import { Card, Button } from "antd";
import { Link } from "react-router-dom";
import TenderCard from "./TenderCard";

import { useAllSupplierTenders } from "../hooks/useAllSupplierTenders";

export const OpenTendersList = () => {
  const { data, loading, error } = useAllSupplierTenders({
    variables: {
      status: "open",
    },
  });

  if (error) {
    return (
      <p className="flex min-h-full min-w-full items-center justify-center text-red-500">
        Алдаа гарлаа...
      </p>
    );
  }

  return (
    <Card
      loading={loading}
      title={
        <div className="flex items-center gap-1.5">
          <span>Идэвхтэй худалдан авалт</span>
          <div className="flex h-[22px] w-[22px] items-center justify-center rounded-lg border border-[#E9EAEB] bg-[#FAFAFA] px-2 py-0.5">
            <span className="text-xs font-medium text-[#414651]">
              {data?.length}
            </span>
          </div>
        </div>
      }
      styles={{
        header: {
          padding: "7px 12px",
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: "white",
          fontSize: "14px",
        },
        body: {
          padding: "12px",
        },
      }}
      classNames={{
        body: "max-h-[calc(100vh-450px)] overflow-y-scroll",
      }}
      extra={
        <Button>
          <Link to={`/supplier-tenders`} rel="noopener noreferrer">
            Дэлгэрэнгүй
          </Link>
        </Button>
      }
    >
      <div className="flex flex-col gap-3 ">
        {data?.map((tender) => (
          <TenderCard key={tender._id} tender={tender} />
        ))}
      </div>
    </Card>
  );
};
