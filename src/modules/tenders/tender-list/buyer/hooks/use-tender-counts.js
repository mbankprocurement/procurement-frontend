import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";

import { queries } from "@/modules/tenders/graphql";

export const useTenderCounts = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";
  const subscriber = searchParams.getAll("subscriber");
  const number = searchParams.get("number");
  const tenderName = searchParams.get("tenderName");
  const accessOfficer = searchParams.get("accessOfficer");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const { data, loading } = useQuery(queries.TENDER_COUNTS, {
    variables: {
      status,
      subscriber,
      number,
      tenderName,
      accessOfficer,
      startDate,
      endDate,
    },
  });
  return {
    tenderCounts: data?.tenderCounts,
    loading,
  };
};
