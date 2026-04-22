/**
 * Cell component for displaying formatted price
 */
export const PriceCell = ({ products }) => {
  if (!products) {
    return "-";
  }

  const totalPrice = products.reduce((acc, curr) => {
    acc += curr.totalPriceVat;
    return acc;
  }, 0);

  const formattedPrice = parseInt(totalPrice).toLocaleString("en-US");

  return `${formattedPrice} ₮`;
};
