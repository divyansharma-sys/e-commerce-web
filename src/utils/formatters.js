export const formatPrice = (price) => {
  if (price === undefined || price === null) return '₹0';
  return '₹' + Number(price).toLocaleString('en-IN');
};

export const formatNumber = (num) => {
  if (!num) return '0';
  if (num >= 100000) return (num / 100000).toFixed(1) + ' Lakh';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

export const calculateSavings = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0;
  return originalPrice - price;
};

export const getEstimatedDelivery = (days = 2) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};
