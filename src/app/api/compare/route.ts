/**
 * app/api/compare/route.ts
 *
 * POST /api/compare
 *
 * The ONLY entry-point the frontend ever calls. It:
 *  1. Validates the request body with Zod
 *  2. Delegates to services/compare.ts (which calls Apify via lib/apify.ts)
 *  3. Returns a consistent ApiResponse JSON envelope
 *
 * No Apify credentials, no domain logic, no data normalisation live here.
 * This file is intentionally thin.
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { fetchComparisons } from '@/services/compare';
import type { ApiResponse } from '@/types/provider';

/* ─── Request validation schema ─────────────────────────────────────────── */

const compareSchema = z.object({
  /** Service category to compare */
  service: z.enum(['electricity', 'gas', 'internet'] as const, {
    message: "service must be 'electricity', 'gas', or 'internet'",
  }),

  /** German 5-digit postal code — also accepts legacy `plz` field */
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, 'postalCode must be exactly 5 digits')
    .nullish(),

  /** Legacy field from CompareWidget (mapped → postalCode at runtime) */
  plz: z
    .string()
    .trim()
    .regex(/^\d{5}$/, 'plz must be exactly 5 digits')
    .nullish(),

  /** Annual kWh consumption for electricity / gas */
  consumption: z.coerce.number().min(100).max(1_000_000).nullish(),

  /** Desired download speed in Mbit/s for internet */
  speed: z.coerce.number().min(1).max(10_000).nullish(),

  /** Sort preference forwarded from the filter sidebar */
  sort: z.enum(['price_asc', 'price_desc', 'rating'] as const).nullish().default('price_asc'),
});

type CompareBody = z.infer<typeof compareSchema>;

/* ─── Route handler ─────────────────────────────────────────────────────── */

export async function POST(request: Request): Promise<NextResponse<ApiResponse>> {
  /* 1. Parse body */
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return errorResponse('Request body must be valid JSON', 400, 'INVALID_JSON');
  }

  /* 2. Validate */
  const parsed = compareSchema.safeParse(rawBody);
  if (!parsed.success) {
    const message = parsed.error.issues
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join('; ');
    return errorResponse(message, 422, 'VALIDATION_ERROR');
  }

  const body: CompareBody = parsed.data;

  // Resolve postalCode: prefer explicit `postalCode`, fall back to legacy `plz`
  const postalCode = body.postalCode ?? body.plz ?? '10115';

  /* 3. Delegate to service layer */
  try {
    const { providers, source } = await fetchComparisons({
      service: body.service,
      postalCode,
      consumption: body.consumption ?? undefined,
      speed: body.speed ?? undefined,
      sort: body.sort ?? undefined,
    });

    return NextResponse.json({
      success: true,
      count: providers.length,
      data: providers,      // ← kept as `data` for backwards compat with Results page
      source,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'An unexpected error occurred';

    console.error('[POST /api/compare] Unhandled error:', err);

    return errorResponse(message, 500, 'INTERNAL_ERROR');
  }
}

/* ─── Helper ─────────────────────────────────────────────────────────────── */

function errorResponse(
  error: string,
  status: number,
  code: string
): NextResponse<ApiResponse> {
  return NextResponse.json({ success: false, error, code }, { status });
}
