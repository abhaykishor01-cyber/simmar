// Indian Rupee (₹) formatting helper with Indian number system support
export function formatINR(amount: number): string {
  if (isNaN(amount)) return '₹0';
  const rounded = Math.round(amount);
  
  // Use Indian Number Format (en-IN)
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(rounded);
  } catch (e) {
    return `₹${rounded.toLocaleString('en-IN')}`;
  }
}

export function formatINRPrecise(amount: number): string {
  if (isNaN(amount)) return '₹0.00';
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (e) {
    return `₹${amount.toFixed(2)}`;
  }
}
