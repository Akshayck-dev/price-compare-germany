/**
 * services/compare.ts
 *
 * Domain service layer – the only place that knows both about
 * external provider data AND the canonical Provider model.
 *
 * Responsibilities:
 *  • Build the actor input payload from a validated CompareRequest
 *  • Call the Apify abstraction (lib/apify.ts) to get raw data
 *  • Normalise raw ApifyTariff[] → canonical Provider[]
 *  • Sort results
 *  • Provide a rich mock fallback when Apify is not configured
 *
 * To swap Apify for the official Verivox API later, only this file
 * and lib/apify.ts change – the route handler and all UI are untouched.
 */

import { runApifyActor, ApifyConfigError } from '@/lib/apify';
import type {
  Provider,
  CompareRequest,
  ApifyTariff,
} from '@/types/provider';

/* ─── Normalisation ─────────────────────────────────────────────────────── */

/**
 * Converts a raw Apify actor item into our canonical Provider shape.
 * Every field has a sensible default so we never surface `undefined`
 * to the frontend.
 */
function normaliseTariff(
  raw: ApifyTariff,
  service: CompareRequest['service']
): Provider {
  const name = (raw.providerName ?? 'Unbekannter Anbieter').trim();
  const tariff = (raw.tariffName ?? '').trim();

  // Stable slug-based ID
  const id = `${slugify(name)}-${slugify(tariff || 'standard')}`;

  // Price resolution: prefer gross (incl. VAT) figures
  const pricePerKwh =
    raw.workingPriceGross ?? raw.workingPriceNet ?? 0;
  const basePrice =
    raw.basicPriceGross ?? raw.basicPriceNet ?? 0;

  // Derive monthly/yearly from the gross fields if the actor doesn't send them
  const yearlyPrice =
    raw.annualTotal ??
    raw.monthlyBasicFee != null
      ? (raw.monthlyBasicFee ?? 0) * 12
      : 0;
  const monthlyPrice =
    raw.monthlyBasicFee ?? Math.round((yearlyPrice / 12) * 100) / 100;

  const benefits = buildBenefits(raw);

  return {
    id,
    name,
    logo: slugify(name),
    rating: raw.stars ?? 4.0,
    monthlyPrice: round2(monthlyPrice),
    yearlyPrice: round2(yearlyPrice),
    pricePerKwh: round4(pricePerKwh),
    basePrice: round2(basePrice),
    bonus: raw.newCustomerBonus ?? 0,
    durationMonths: raw.contractDurationMonths ?? 12,
    priceGuaranteeMonths: raw.priceGuaranteeMonths ?? 0,
    greenEnergy: raw.isGreenEnergy ?? false,
    benefits,
    service,
  };
}

function buildBenefits(raw: ApifyTariff): string[] {
  const out: string[] = [];
  if (raw.isGreenEnergy) out.push('100% Ökostrom');
  if (raw.newCustomerBonus && raw.newCustomerBonus > 0) {
    out.push(`${raw.newCustomerBonus} € Neukundenbonus`);
  }
  if (raw.priceGuaranteeMonths && raw.priceGuaranteeMonths > 0) {
    out.push(`${raw.priceGuaranteeMonths} Monate Preisgarantie`);
  }
  if (raw.tags) out.push(...raw.tags.slice(0, 2));
  return out.slice(0, 5);
}

/* ─── Sorting ───────────────────────────────────────────────────────────── */

function sortProviders(
  providers: Provider[],
  sort: CompareRequest['sort']
): Provider[] {
  const copy = [...providers];
  switch (sort) {
    case 'price_desc':
      return copy.sort((a, b) => b.yearlyPrice - a.yearlyPrice);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'price_asc':
    default:
      return copy.sort((a, b) => a.yearlyPrice - b.yearlyPrice);
  }
}

/* ─── Actor input builder ───────────────────────────────────────────────── */

/**
 * Maps our canonical CompareRequest to the studio-amba~verivox-scraper
 * actor's expected input schema.
 *
 * Confirmed input fields from the actor (pay-per-event pricing):
 *   zip          – 5-digit German postal code
 *   category     – "electricity" | "gas" | "internet"
 *   consumption  – annual kWh (electricity/gas)
 *   downloadSpeed – desired Mbit/s (internet)
 *   maxResults   – cap on returned tariffs
 */
function buildActorInput(req: CompareRequest): Record<string, unknown> {
  const base: Record<string, unknown> = {
    zip: req.postalCode,
    category: req.service,           // actor uses 'electricity'/'gas'/'internet' directly
    maxResults: 20,
  };

  if (req.consumption != null) base.consumption = req.consumption;
  if (req.speed != null) base.downloadSpeed = req.speed;

  return base;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _serviceToEnergyType(service: CompareRequest['service']): string {
  // Reserved for future adapter compatibility (e.g. official Verivox API)
  const map: Record<CompareRequest['service'], string> = {
    electricity: 'ELECTRICITY',
    gas: 'GAS',
    internet: 'DSL',
  };
  return map[service];
}

/* ─── Main service function ─────────────────────────────────────────────── */

export interface CompareResult {
  providers: Provider[];
  source: 'apify' | 'fallback';
}

/**
 * Fetch and normalise tariff results for the given request.
 *
 * Falls back to rich mock data when:
 *   - APIFY_TOKEN / APIFY_ACTOR_ID are not set (dev mode)
 *   - The Apify actor returns 0 results (anti-scrape protection, etc.)
 */
export async function fetchComparisons(
  req: CompareRequest
): Promise<CompareResult> {
  try {
    const input = buildActorInput(req);
    const rawItems = await runApifyActor(input);

    if (rawItems.length > 0) {
      const providers = sortProviders(
        rawItems.map((item) => normaliseTariff(item, req.service)),
        req.sort
      );
      return { providers, source: 'apify' };
    }

    // Actor ran but returned empty – treat as fallback
    console.warn(
      '[CompareService] Apify returned 0 items. Using fallback data.'
    );
    return { providers: sortProviders(getMockProviders(req.service), req.sort), source: 'fallback' };
  } catch (err) {
    console.error(`[Apify Debug] Error message: ${err instanceof Error ? err.message : String(err)}`);
    if (err instanceof ApifyConfigError) {
      // Missing env vars – expected in development, not an error
      console.info('[CompareService] Apify not configured. Using fallback data.');
    } else {
      console.error('[CompareService] Apify call failed:', err);
    }

    return {
      providers: sortProviders(getMockProviders(req.service), req.sort),
      source: 'fallback',
    };
  }
}

/* ─── Fallback mock data ────────────────────────────────────────────────── */

function getMockProviders(service: CompareRequest['service']): Provider[] {
  const electricity: Provider[] = [
    {
      id: 'octopus-energy-flex',
      name: 'Octopus Energy',
      logo: 'octopus',
      rating: 4.9,
      monthlyPrice: 79.90,
      yearlyPrice: 958.80,
      pricePerKwh: 0.2595,
      basePrice: 11.50,
      bonus: 200,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: true,
      benefits: ['100% Ökostrom', '200 € Neukundenbonus', '12 Monate Preisgarantie', 'Kein Mindestverbrauch'],
      service: 'electricity',
    },
    {
      id: 'yello-strom-classic',
      name: 'Yello Strom',
      logo: 'yello',
      rating: 4.5,
      monthlyPrice: 82.40,
      yearlyPrice: 988.80,
      pricePerKwh: 0.269,
      basePrice: 11.00,
      bonus: 180,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: true,
      benefits: ['100% Ökostrom', '180 € Neukundenbonus', 'App-Steuerung', 'Smart Meter inklusive'],
      service: 'electricity',
    },
    {
      id: 'eprimo-strom-go',
      name: 'eprimo',
      logo: 'eprimo',
      rating: 4.4,
      monthlyPrice: 84.90,
      yearlyPrice: 1018.80,
      pricePerKwh: 0.279,
      basePrice: 11.90,
      bonus: 120,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: false,
      benefits: ['120 € Neukundenbonus', 'Flexible Laufzeit', '12 Monate Preisgarantie'],
      service: 'electricity',
    },
    {
      id: 'eon-strom-aktiv',
      name: 'E.ON',
      logo: 'eon',
      rating: 4.8,
      monthlyPrice: 87.50,
      yearlyPrice: 1050.00,
      pricePerKwh: 0.289,
      basePrice: 12.00,
      bonus: 150,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: true,
      benefits: ['100% Ökostrom', '150 € Neukundenbonus', 'Smart Meter inklusive', 'App-Steuerung'],
      service: 'electricity',
    },
    {
      id: 'enbw-strom-mix',
      name: 'EnBW',
      logo: 'enbw',
      rating: 4.7,
      monthlyPrice: 89.90,
      yearlyPrice: 1078.80,
      pricePerKwh: 0.295,
      basePrice: 12.50,
      bonus: 50,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: true,
      benefits: ['Regionalstrom aus BW', '50 € Bonus', 'E-Mobility Rabatt'],
      service: 'electricity',
    },
    {
      id: 'vattenfall-strom-24',
      name: 'Vattenfall',
      logo: 'vattenfall',
      rating: 4.6,
      monthlyPrice: 91.20,
      yearlyPrice: 1094.40,
      pricePerKwh: 0.299,
      basePrice: 13.00,
      bonus: 100,
      durationMonths: 24,
      priceGuaranteeMonths: 24,
      greenEnergy: false,
      benefits: ['24 Monate Preisgarantie', '100 € Bonus', 'Zuverlässiger Versorger'],
      service: 'electricity',
    },
    {
      id: 'rwe-strom-nature',
      name: 'RWE',
      logo: 'rwe',
      rating: 4.6,
      monthlyPrice: 93.50,
      yearlyPrice: 1122.00,
      pricePerKwh: 0.307,
      basePrice: 13.50,
      bonus: 80,
      durationMonths: 12,
      priceGuaranteeMonths: 12,
      greenEnergy: true,
      benefits: ['100% Ökostrom', '80 € Neukundenbonus', 'RWE SmartHome kompatibel'],
      service: 'electricity',
    },
  ];

  const gas: Provider[] = electricity.map((p) => ({
    ...p,
    id: p.id.replace('strom', 'gas'),
    monthlyPrice: round2(p.monthlyPrice * 1.6),
    yearlyPrice: round2(p.yearlyPrice * 1.6),
    pricePerKwh: round4(p.pricePerKwh * 0.4),
    greenEnergy: false,
    service: 'gas' as const,
    benefits: p.benefits.filter((b) => !b.includes('Ökostrom')),
  }));

  const internet: Provider[] = [
    {
      id: 'telekom-magenta-100',
      name: 'Telekom',
      logo: 'telekom',
      rating: 4.7,
      monthlyPrice: 39.95,
      yearlyPrice: 479.40,
      pricePerKwh: 0,
      basePrice: 39.95,
      bonus: 0,
      durationMonths: 24,
      priceGuaranteeMonths: 24,
      greenEnergy: false,
      benefits: ['Bis 100 Mbit/s', 'WLAN-Router inklusive', '24 Monate Preisstabilität'],
      service: 'internet',
    },
    {
      id: 'vodafone-red-250',
      name: 'Vodafone',
      logo: 'vodafone',
      rating: 4.4,
      monthlyPrice: 34.99,
      yearlyPrice: 419.88,
      pricePerKwh: 0,
      basePrice: 34.99,
      bonus: 50,
      durationMonths: 24,
      priceGuaranteeMonths: 12,
      greenEnergy: false,
      benefits: ['Bis 250 Mbit/s', '50 € Aktivierungsbonus', 'GigaTV möglich'],
      service: 'internet',
    },
    {
      id: 'o2-my-home-500',
      name: 'o2',
      logo: 'o2',
      rating: 4.3,
      monthlyPrice: 29.99,
      yearlyPrice: 359.88,
      pricePerKwh: 0,
      basePrice: 29.99,
      bonus: 100,
      durationMonths: 24,
      priceGuaranteeMonths: 24,
      greenEnergy: false,
      benefits: ['Bis 500 Mbit/s', '100 € Wechselbonus', 'Keine Anschlussgebühr'],
      service: 'internet',
    },
  ];

  const map: Record<CompareRequest['service'], Provider[]> = {
    electricity,
    gas,
    internet,
  };

  return map[service] ?? electricity;
}

/* ─── Utility helpers ───────────────────────────────────────────────────── */

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[äöüß]/g, (c) =>
      ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c] ?? c)
    )
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
