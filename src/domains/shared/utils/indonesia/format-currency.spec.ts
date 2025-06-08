/**
 * Tests for Indonesian currency formatting utilities
 */

import {
  formatRupiah,
  parseRupiah,
  formatRupiahShort,
  isValidCurrencyAmount,
  calculatePriceWithTax,
} from './format-currency';

describe('formatRupiah', () => {
  it('should format positive numbers correctly', () => {
    expect(formatRupiah(1000000)).toBe('Rp 1.000.000');
    expect(formatRupiah(5000)).toBe('Rp 5.000');
    expect(formatRupiah(0)).toBe('Rp 0');
  });

  it('should format negative numbers correctly', () => {
    expect(formatRupiah(-1000000)).toBe('-Rp 1.000.000');
    expect(formatRupiah(-5000)).toBe('-Rp 5.000');
  });

  it('should handle showSymbol parameter', () => {
    expect(formatRupiah(1000000, false)).toBe('1.000.000');
    expect(formatRupiah(5000, false)).toBe('5.000');
  });

  it('should handle invalid inputs', () => {
    expect(formatRupiah(null as unknown as number)).toBe('Rp 0');
    expect(formatRupiah(undefined as unknown as number)).toBe('Rp 0');
    expect(formatRupiah(NaN)).toBe('Rp 0');
    expect(formatRupiah('string' as unknown as number)).toBe('Rp 0');
  });
});

describe('parseRupiah', () => {
  it('should parse currency strings correctly', () => {
    expect(parseRupiah('Rp 1.000.000')).toBe(1000000);
    expect(parseRupiah('Rp. 5.000')).toBe(5000);
    expect(parseRupiah('1.000.000')).toBe(1000000);
    expect(parseRupiah('Rp1.500.000')).toBe(1500000);
  });

  it('should handle negative values', () => {
    expect(parseRupiah('-Rp 1.000.000')).toBe(-1000000);
    expect(parseRupiah('Rp -5.000')).toBe(-5000);
  });

  it('should handle invalid inputs', () => {
    expect(parseRupiah(null as unknown as string)).toBe(0);
    expect(parseRupiah(undefined as unknown as string)).toBe(0);
    expect(parseRupiah('')).toBe(0);
    expect(parseRupiah('invalid')).toBe(0);
    expect(parseRupiah(123 as unknown as string)).toBe(0);
  });

  it('should handle decimal values', () => {
    expect(parseRupiah('Rp 1.000,50')).toBe(1000.5);
    expect(parseRupiah('500,25')).toBe(500.25);
  });
});

describe('formatRupiahShort', () => {
  it('should format large numbers with abbreviations', () => {
    expect(formatRupiahShort(1500000000000)).toBe('Rp 1.5T');
    expect(formatRupiahShort(2500000000)).toBe('Rp 2.5M');
    expect(formatRupiahShort(3500000)).toBe('Rp 3.5Jt');
    expect(formatRupiahShort(4500)).toBe('Rp 4.5Rb');
    expect(formatRupiahShort(500)).toBe('Rp 500');
  });

  it('should handle negative numbers', () => {
    expect(formatRupiahShort(-1500000000)).toBe('Rp -1.5M');
    expect(formatRupiahShort(-3500000)).toBe('Rp -3.5Jt');
  });

  it('should handle invalid inputs', () => {
    expect(formatRupiahShort(null as unknown as number)).toBe('Rp 0');
    expect(formatRupiahShort(undefined as unknown as number)).toBe('Rp 0');
    expect(formatRupiahShort(NaN)).toBe('Rp 0');
  });
});

describe('isValidCurrencyAmount', () => {
  it('should validate correct currency amounts', () => {
    expect(isValidCurrencyAmount('1000000')).toBe(true);
    expect(isValidCurrencyAmount('Rp 1.000.000')).toBe(true);
    expect(isValidCurrencyAmount('Rp. 5.000')).toBe(true);
    expect(isValidCurrencyAmount('1000.50')).toBe(true);
    expect(isValidCurrencyAmount('-5000')).toBe(true);
  });

  it('should reject invalid currency amounts', () => {
    expect(isValidCurrencyAmount('')).toBe(false);
    expect(isValidCurrencyAmount(null as unknown as string)).toBe(false);
    expect(isValidCurrencyAmount('abc')).toBe(false);
    expect(isValidCurrencyAmount('Rp abc')).toBe(false);
    expect(isValidCurrencyAmount('1.000.000.000.000')).toBe(false);
  });
});

describe('calculatePriceWithTax', () => {
  it('should calculate price with default 11% tax', () => {
    const result = calculatePriceWithTax(1000000);
    expect(result.basePrice).toBe(1000000);
    expect(result.tax).toBe(110000);
    expect(result.total).toBe(1110000);
    expect(result.formattedTotal).toBe('Rp 1.110.000');
  });

  it('should calculate price with custom tax rate', () => {
    const result = calculatePriceWithTax(1000000, 0.1);
    expect(result.basePrice).toBe(1000000);
    expect(result.tax).toBe(100000);
    expect(result.total).toBe(1100000);
  });

  it('should return formatted values', () => {
    const result = calculatePriceWithTax(5000000);
    expect(result.formattedBasePrice).toBe('Rp 5.000.000');
    expect(result.formattedTax).toBe('Rp 550.000');
    expect(result.formattedTotal).toBe('Rp 5.550.000');
  });

  it('should handle zero and negative values', () => {
    const zeroResult = calculatePriceWithTax(0);
    expect(zeroResult.total).toBe(0);
    
    const negativeResult = calculatePriceWithTax(-1000000);
    expect(negativeResult.tax).toBe(-110000);
    expect(negativeResult.total).toBe(-1110000);
  });
});