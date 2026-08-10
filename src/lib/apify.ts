/**
 * lib/apify.ts
 *
 * Thin, reusable HTTP wrapper around the Apify platform API.
 *
 * Responsibilities:
 *  • Read credentials from environment (server-only – never imported client-side)
 *  • Start an actor run synchronously and return the raw dataset items
 *  • Handle timeout, retries, and surface meaningful errors
 *
 * Nothing in this file knows about electricity, gas, or internet tariffs.
 * All domain logic lives in services/compare.ts.
 */

import type { ApifyRunOutput, ApifyTariff } from '@/types/provider';

/* ─── Configuration ─────────────────────────────────────────────────────── */

const APIFY_BASE_URL = 'https://api.apify.com/v2';

/** Milliseconds to wait for an Apify run to complete before aborting */
const DEFAULT_TIMEOUT_MS = 55_000; // just under Vercel's 60 s limit

/** How many times to retry on transient network/5xx failures */
const MAX_RETRIES = 2;

/** Back-off in ms between retries (doubles each attempt) */
const RETRY_BASE_DELAY_MS = 1_000;

/* ─── Internal helpers ──────────────────────────────────────────────────── */

function getCredentials(): { token: string; actorId: string } {
  const token = process.env.APIFY_TOKEN;
  const actorId = process.env.APIFY_ACTOR_ID;

  console.info(`[Apify Debug] Environment loaded - Token present: ${!!token}, Actor ID: ${actorId}`);

  if (!token) {
    throw new ApifyConfigError(
      'APIFY_TOKEN environment variable is not set. ' +
        'Add it to your .env.local file.'
    );
  }
  if (!actorId) {
    throw new ApifyConfigError(
      'APIFY_ACTOR_ID environment variable is not set. ' +
        'Add it to your .env.local file.'
    );
  }

  return { token, actorId };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetch with an AbortController timeout and automatic retries on
 * transient failures (network errors, 429, 5xx).
 */
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
  attempt = 0
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    // Retry on rate-limit or server error
    if ((response.status === 429 || response.status >= 500) && attempt < MAX_RETRIES) {
      const delay = RETRY_BASE_DELAY_MS * 2 ** attempt;
      console.warn(
        `[Apify] HTTP ${response.status} on attempt ${attempt + 1}. Retrying in ${delay}ms…`
      );
      await sleep(delay);
      return fetchWithRetry(url, options, timeoutMs, attempt + 1);
    }

    return response;
  } catch (err) {
    if ((err instanceof Error && err.name === 'AbortError')) {
      throw new ApifyTimeoutError(
        `Apify request timed out after ${timeoutMs}ms`
      );
    }

    // Retry on transient network errors
    if (attempt < MAX_RETRIES) {
      const delay = RETRY_BASE_DELAY_MS * 2 ** attempt;
      console.warn(
        `[Apify] Network error on attempt ${attempt + 1}: ${String(err)}. Retrying in ${delay}ms…`
      );
      await sleep(delay);
      return fetchWithRetry(url, options, timeoutMs, attempt + 1);
    }

    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/* ─── Public API ────────────────────────────────────────────────────────── */

/**
 * Run an Apify actor synchronously and return its dataset items.
 *
 * Uses the /runs/sync-get-dataset-items endpoint so the dataset
 * is returned in a single HTTP round-trip without polling.
 *
 * @param input  - Actor input payload (arbitrary JSON)
 * @returns      Raw array of dataset items from the actor
 */
export async function runApifyActor(
  input: Record<string, unknown>
): Promise<ApifyTariff[]> {
  const { token, actorId } = getCredentials();

  const url =
    `${APIFY_BASE_URL}/acts/${encodeURIComponent(actorId)}/runs` +
    `?token=${token}&waitForFinish=60`;

  console.info(`[Apify Debug] Starting actor: ${actorId}`);
  console.info(`[Apify Debug] Waiting for completion...`);

  // 1. Start the run
  const runResponse = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!runResponse.ok) {
    const body = await runResponse.text().catch(() => '');
    throw new ApifyApiError(
      `Actor run failed: HTTP ${runResponse.status}`,
      runResponse.status,
      body
    );
  }

  const runData = (await runResponse.json()) as { data?: { id?: string; defaultDatasetId?: string; status?: string } };
  const runId = runData?.data?.id;
  const datasetId = runData?.data?.defaultDatasetId;
  const runStatus = runData?.data?.status;

  console.info(`[Apify Debug] Actor run ID: ${runId}`);

  if (!datasetId) {
    throw new ApifyApiError(
      `Actor run did not return a dataset ID. Status: ${runStatus ?? 'unknown'}`,
      500,
      JSON.stringify(runData)
    );
  }

  if (runStatus === 'FAILED' || runStatus === 'ABORTED' || runStatus === 'TIMED-OUT') {
    throw new ApifyApiError(
      `Actor run ended with status: ${runStatus}`,
      500,
      JSON.stringify(runData)
    );
  }

  console.info(`[Apify Debug] Run finished. Status: ${runStatus}. Dataset ID: ${datasetId}`);

  // 2. Fetch the dataset items
  const datasetUrl =
    `${APIFY_BASE_URL}/datasets/${datasetId}/items` +
    `?token=${token}&clean=true&format=json`;

  const datasetResponse = await fetchWithRetry(datasetUrl, { method: 'GET' });

  if (!datasetResponse.ok) {
    throw new ApifyApiError(
      `Failed to fetch dataset: HTTP ${datasetResponse.status}`,
      datasetResponse.status,
      await datasetResponse.text().catch(() => '')
    );
  }

  const raw: unknown = await datasetResponse.json();
  console.info(`[Apify Debug] Raw response: ${JSON.stringify(raw).slice(0, 500)}...`);

  // Dataset endpoint returns an array or a wrapper object
  if (Array.isArray(raw)) {
    console.info(`[Apify Debug] Dataset item count: ${raw.length}`);
    return raw as ApifyTariff[];
  }

  const wrapped = raw as ApifyRunOutput;
  if (Array.isArray(wrapped?.items)) {
    console.info(`[Apify Debug] Dataset item count: ${wrapped.items.length}`);
    return wrapped.items;
  }

  console.warn('[Apify] Unexpected dataset shape – returning empty array.', raw);
  return [];
}

/* ─── Custom Errors ─────────────────────────────────────────────────────── */

export class ApifyConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApifyConfigError';
  }
}

export class ApifyTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApifyTimeoutError';
  }
}

export class ApifyApiError extends Error {
  public readonly statusCode: number;
  public readonly rawBody: string;

  constructor(message: string, statusCode: number, rawBody = '') {
    super(message);
    this.name = 'ApifyApiError';
    this.statusCode = statusCode;
    this.rawBody = rawBody;
  }
}
