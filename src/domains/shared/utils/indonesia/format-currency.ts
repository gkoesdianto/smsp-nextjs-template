/**
 * Indonesian currency formatting utilities
 */

interface PriceWithTax {
  basePrice: number;
  tax: number;
  total: number;
  formattedBasePrice: string;
  formattedTax: string;
  formattedTotal: string;
}

/**
 * Format number to Indonesian Rupiah currency format
 */
export function formatRupiah(amount: number, showSymbol: boolean = true): string {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return showSymbol ? 'Rp 0' : '0';
  }

  // Format with Indonesian locale
  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));

  // Add symbol if needed
  const result = showSymbol ? `Rp ${formatted}` : formatted;
  
  // Handle negative numbers
  return amount < 0 ? `-${result}` : result;
}

/**
 * Parse Indonesian currency string to number
 */
export function parseRupiah(currencyString: string): number {
  if (!currencyString || typeof currencyString !== 'string') {
    return 0;
  }

  // Remove currency symbol and spaces
  const cleanString = currencyString
    .replace(/Rp\.?\s*/gi, '')
    .replace(/\./g, '') // Remove thousand separators
    .replace(/,/g, '.') // Replace decimal comma with dot
    .trim();

  const parsed = parseFloat(cleanString);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Format number with abbreviated suffix for large numbers
 */
export function formatRupiahShort(amount: number): string {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return 'Rp 0';
  }

  const trillion = 1000000000000;
  const billion = 1000000000;
  const million = 1000000;
  const thousand = 1000;

  let result: string;
  if (Math.abs(amount) >= trillion) {
    result = `${(amount / trillion).toFixed(1)}T`;
  } else if (Math.abs(amount) >= billion) {
    result = `${(amount / billion).toFixed(1)}M`;
  } else if (Math.abs(amount) >= million) {
    result = `${(amount / million).toFixed(1)}Jt`;
  } else if (Math.abs(amount) >= thousand) {
    result = `${(amount / thousand).toFixed(1)}Rb`;
  } else {
    result = amount.toString();
  }

  return `Rp ${amount < 0 ? '-' : ''}${result.replace('-', '')}`;
}

/**
 * Validate if a string is a valid currency amount
 */
export function isValidCurrencyAmount(value: string): boolean {
  if (!value || typeof value !== 'string') return false;
  
  // Remove currency symbol
  const withoutCurrency = value.replace(/Rp\.?\s*/gi, '').trim();
  
  // Pattern 1: Indonesian format with dots as thousand separators (1.000.000 or 1.000,00)
  const indonesianPattern = /^-?\d{1,3}(\.\d{3})*(\,\d{1,2})?$/;
  
  // Pattern 2: Plain number or English format (1000000 or 1000.50)
  const plainPattern = /^-?\d+(\.\d{1,2})?$/;
  
  // Pattern 3: Check for too many separator groups (invalid)
  const tooManyGroups = /\d{1,3}(\.\d{3}){4,}/; // 4 or more groups of thousands
  
  if (tooManyGroups.test(withoutCurrency)) {
    return false;
  }
  
  return indonesianPattern.test(withoutCurrency) || plainPattern.test(withoutCurrency);
}

/**
 * Calculate price with tax (PPN)
 */
export function calculatePriceWithTax(basePrice: number, taxRate: number = 0.11): PriceWithTax {
  const tax = Math.round(basePrice * taxRate);
  const total = basePrice + tax;
  
  return {
    basePrice,
    tax,
    total,
    formattedBasePrice: formatRupiah(basePrice),
    formattedTax: formatRupiah(tax),
    formattedTotal: formatRupiah(total),
  };
}