/**
 * Cell component for displaying awarded amount
 */
export const AwardedAmountCell = ({ reproposal = {} }) => {
  const { internalFields } = reproposal || {};

  if (!internalFields?.awardedAmount) {
    return "-";
  }

  const { awardedAmount, currency } = internalFields;

  const currencySymbols = {
    usd: "$",
    mnt: "₮",
    cny: "¥",
  };

  const currencySymbol = currencySymbols[currency] || "";
  const formattedAmount = parseInt(awardedAmount).toLocaleString("en-US");

  return `${formattedAmount} ${currencySymbol}`;
};
