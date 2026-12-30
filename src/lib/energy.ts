/** TRON protocol reference constants used by the calculator and rent console. */
export const SUN_PER_TRX = 1_000_000;
export const ENERGY_FEE_SUN = 210; // chain energy unit price (SUN)
export const USDT_ENERGY_HELD = 65_000;
export const USDT_ENERGY_NEW = 131_000;
export const BANDWIDTH_TRX = 0.345;
export const REFERENCE_TRX_USD = 0.2486;

export type DurationKey = "1h" | "1d" | "3d";
export type RecipientType = "held" | "new";

export const RENTAL_SUN_PER_ENERGY: Record<DurationKey, number> = {
  "1h": 42,
  "1d": 96,
  "3d": 148,
};

export const DURATION_HOURS: Record<DurationKey, number> = {
  "1h": 1,
  "1d": 24,
  "3d": 72,
};

export function energyForRecipient(type: RecipientType) {
  return type === "new" ? USDT_ENERGY_NEW : USDT_ENERGY_HELD;
}

export function burnTrxForEnergy(energy: number) {
  return (energy * ENERGY_FEE_SUN) / SUN_PER_TRX;
}

export function rentTrxForEnergy(energy: number, duration: DurationKey) {
  return (energy * RENTAL_SUN_PER_ENERGY[duration]) / SUN_PER_TRX;
}

export function quoteTransfer(params: {
  transfers: number;
  recipient: RecipientType;
  duration: DurationKey;
  trxUsd?: number;
}) {
  const trxUsd = params.trxUsd ?? REFERENCE_TRX_USD;
  const energyEach = energyForRecipient(params.recipient);
  const transfers = Math.max(0, params.transfers);
  const burnEach = burnTrxForEnergy(energyEach) + BANDWIDTH_TRX;
  const rentEach = rentTrxForEnergy(energyEach, params.duration);
  const burnTotal = burnEach * transfers;
  const rentTotal = rentEach * transfers;
  const savedTrx = Math.max(0, burnTotal - rentTotal);
  const savedPct = burnTotal === 0 ? 0 : (savedTrx / burnTotal) * 100;

  return {
    energyEach,
    energyTotal: energyEach * transfers,
    burnEach,
    rentEach,
    burnTotal,
    rentTotal,
    savedTrx,
    savedUsd: savedTrx * trxUsd,
    burnUsd: burnTotal * trxUsd,
    rentUsd: rentTotal * trxUsd,
    savedPct,
  };
}

export function formatTrx(value: number, digits = 2) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatUsd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

export function formatInt(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export function isTronAddress(value: string) {
  return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(value.trim());
}
