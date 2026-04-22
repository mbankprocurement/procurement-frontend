import { Card } from "antd";
import { useParticipatedSuppliersCounts } from "@/modules/tenders/hooks/detail/useSuppliers";

const PREQUALIFICATION_STATUS_DICTIONARY = {
  qualified: "Зөвшөөрсөн",
  unQualified: "Татгалзсан",
  pending: "Хариу өгөх",
};

export default function ParticipatedSuppliersCounts() {
  const { counts = {}, loading, error } = useParticipatedSuppliersCounts();

  if (error) {
    console.error(error);
    return null;
  }
  const entries = Object.entries(PREQUALIFICATION_STATUS_DICTIONARY);

  return (
    <Card
      classNames={{
        body: "p-4",
      }}
      loading={loading}
    >
      <div className="flex gap-4">
        {entries.map(([key, value]) => {
          const count = counts[key];
          const pending = key === "pending";

          return (
            <CountBox key={key} title={value} count={count} pending={pending} />
          );
        })}
      </div>
    </Card>
  );
}

const CountBox = ({ title, count, pending }) => {
  return (
    <div
      className="flex flex-1 flex-col justify-between gap-2 rounded-lg border-[0.5px] border-[#E8E8E8]
          bg-[#F5F5F5] p-2 text-[#000000]"
    >
      <span>{title}</span>
      <span
        className="text-xl font-semibold"
        style={{
          color: pending ? "#D01D26" : "#000000",
        }}
      >
        {count}
      </span>
    </div>
  );
};
