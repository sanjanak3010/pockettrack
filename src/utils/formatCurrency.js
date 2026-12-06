/**
 * Formats a number as a currency string (e.g., $1,250.00).
 * Keeps formatting consistent across summary cards and the transaction table.
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
