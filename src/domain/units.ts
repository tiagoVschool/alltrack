/**
 * Weight unit conversions.
 *
 * Pure functions: no React and no database imports, so they can be tested
 * on their own. The database always stores kg. These functions convert at
 * full precision and never round. Rounding happens only when a value is
 * shown on screen, based on the user's unit setting.
 */

const LB_TO_KG = 0.45359237; // 1 pound = 0.45359237 kilograms

/** Converts kilograms to pounds. Full precision, no rounding. */
export function kgToLb(kg: number): number {
  return kg / LB_TO_KG;
}

/** Converts pounds to kilograms. Full precision, no rounding. */
export function lbToKg(lb: number): number {
  return lb * LB_TO_KG;
}
