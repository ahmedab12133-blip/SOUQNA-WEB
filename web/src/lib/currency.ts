export const DEFAULT_CURRENCY_CODE = 'SDG';
export const DEFAULT_CURRENCY_AR = 'ج.س';

const integerFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function formatPrice(amount: number | null | undefined, currency?: string | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount) || amount < 0) {
    return 'السعر غير محدد';
  }
  if (amount === 0) {
    return 'مجاني';
  }
  const code = currency && currency.trim().length > 0 ? currency.trim() : DEFAULT_CURRENCY_CODE;
  const label = code.toUpperCase() === DEFAULT_CURRENCY_CODE ? `${DEFAULT_CURRENCY_AR} (${DEFAULT_CURRENCY_CODE})` : code.toUpperCase();
  return `${integerFormatter.format(amount)} ${label}`;
}

export function formatCompactPrice(amount: number | null | undefined, currency?: string | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount) || amount < 0) {
    return 'غير محدد';
  }
  if (amount === 0) {
    return 'مجاني';
  }
  const code = currency && currency.trim().length > 0 ? currency.trim() : DEFAULT_CURRENCY_CODE;
  const symbol = code.toUpperCase() === DEFAULT_CURRENCY_CODE ? DEFAULT_CURRENCY_AR : code.toUpperCase();
  return `${integerFormatter.format(amount)} ${symbol}`;
}
