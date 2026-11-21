import { kgToLb, lbToKg } from '../units';

describe('weight unit conversions', () => {
  // 1 lb is defined as exactly 0.45359237 kg, so these results are exact
  // and safe to compare with toBe (exact equality via Object.is).
  test('1 lb is exactly 0.45359237 kg', () => {
    expect(lbToKg(1)).toBe(0.45359237);
  });

  test('0.45359237 kg is exactly 1 lb', () => {
    expect(kgToLb(0.45359237)).toBe(1);
  });

  test('lb -> kg -> lb gives back the original weight', () => {
    const originalLb = 2.9;
    const kg = lbToKg(originalLb);
    const backToLb = kgToLb(kg);
    expect(backToLb).toBeCloseTo(originalLb, 8);
  });
});
