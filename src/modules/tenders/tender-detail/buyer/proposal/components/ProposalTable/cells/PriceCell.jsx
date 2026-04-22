import { useAppContext } from "@/app/providers/AppProvider";

export default function PriceCell({ respondedRfq }) {
  const { priceHidden } = useAppContext();

  if (!respondedRfq) {
    return <span className="text-gray-400">-</span>;
  }

  if (priceHidden) {
    return "*****";
  }

  const totalPrice = respondedRfq.products.reduce((acc, curr) => {
    return acc + (curr.totalPriceVat || 0);
  }, 0);

  return (
    <div className="mr-2 text-end font-medium">
      {parseInt(totalPrice).toLocaleString("en-US")} ₮
    </div>
  );
}
