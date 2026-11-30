export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

export function toPositiveInt(value: unknown, fallback: number): number {
  const parsed = typeof value === "string" ? Number.parseInt(value, 10) : Number.NaN;

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}
