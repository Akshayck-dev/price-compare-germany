/**
 * Canonical Provider model used across the entire application.
 * All external API responses (Apify, Verivox, etc.) must be
 * normalised into this shape before leaving the service layer.
 */
export interface Provider {
  /** Stable unique identifier derived from provider name + tariff name */
  id: string;
  /** Human-readable provider name */
  name: string;
  /** Slug used to resolve a logo asset (e.g. "/logos/eon.svg") */
  logo: string;
  /** Average star rating 1–5 */
  rating: number;
  /** Rounded monthly cost in EUR */
  monthlyPrice: number;
  /** Rounded yearly cost in EUR */
  yearlyPrice: number;
  /** Work price in EUR per kWh */
  pricePerKwh: number;
  /** Fixed monthly base/standing charge in EUR */
  basePrice: number;
  /** One-off new-customer bonus in EUR (0 if none) */
  bonus: number;
  /** Minimum contract duration in months */
  durationMonths: number;
  /** Price-lock guarantee duration in months */
  priceGuaranteeMonths: number;
  /** True if the tariff is supplied from renewable sources */
  greenEnergy: boolean;
  /** Up to 5 key selling-point strings */
  benefits: string[];
  /** Service category this tariff belongs to */
  service: 'electricity' | 'gas' | 'internet';
}

/** Request shape accepted by POST /api/compare */
export interface CompareRequest {
  service: 'electricity' | 'gas' | 'internet';
  /** German postal code (5 digits) */
  postalCode: string;
  /** Annual kWh consumption (electricity / gas) */
  consumption?: number;
  /** Required internet speed in Mbit/s */
  speed?: number;
  /** Sort key forwarded from the filter sidebar */
  sort?: 'price_asc' | 'price_desc' | 'rating';
}

/** Validated error detail returned to the frontend */
export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

/** Successful response returned to the frontend */
export interface ApiSuccess {
  success: true;
  count: number;
  /** Kept as `data` to preserve backwards-compatibility with the Results page */
  data: Provider[];
  source: 'apify' | 'fallback';
}

export type ApiResponse = ApiSuccess | ApiError;

/* ─── Raw Apify / Verivox shapes ────────────────────────────────────────────
   These represent what the Apify actor actually returns before normalisation.
   Keep them isolated here so a provider swap only touches services/compare.ts.
─────────────────────────────────────────────────────────────────────────────*/

export interface ApifyRunOutput {
  /** Apify wraps actor output in an "items" array inside the dataset */
  items: ApifyTariff[];
}

/**
 * Raw tariff shape as returned by the Apify Verivox scraper actor.
 * Field names are intentionally camelCase-mapped from the actor docs.
 * Add / remove fields here as the actor schema evolves.
 */
export interface ApifyTariff {
  providerName?: string;
  tariffName?: string;
  logoUrl?: string;
  monthlyBasicFee?: number;
  annualTotal?: number;
  workingPriceNet?: number;
  workingPriceGross?: number;
  basicPriceNet?: number;
  basicPriceGross?: number;
  contractDurationMonths?: number;
  priceGuaranteeMonths?: number;
  newCustomerBonus?: number;
  isGreenEnergy?: boolean;
  stars?: number;
  tags?: string[];
}
