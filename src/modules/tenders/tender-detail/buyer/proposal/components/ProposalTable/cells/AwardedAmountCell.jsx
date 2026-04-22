import { useAppContext } from "@/app/providers/AppProvider";

const CURRENCY_SYMBOLS = {
  USD: "$",
  MNT: "₮",
  CNY: "¥",
};

export default function AwardedAmountCell({ internalFields }) {
  const { priceHidden } = useAppContext();

  if (!internalFields?.awardedAmount) {
    return <span className="text-gray-400">-</span>;
  }

  if (priceHidden) {
    return "*****";
  }

  const { awardedAmount, currency } = internalFields;
  const currencySymbol = CURRENCY_SYMBOLS[currency.toUpperCase()] || "";

  const formattedAmount = new Intl.NumberFormat("mn-MN").format(awardedAmount);

  return (
    <div className="mr-2 text-end font-medium">
      {formattedAmount} {currencySymbol}
    </div>
  );
}
