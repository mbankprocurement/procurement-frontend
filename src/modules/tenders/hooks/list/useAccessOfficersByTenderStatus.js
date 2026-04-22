import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { useSearchParams } from "react-router-dom";

export const useAccessOfficersByTenderStatus = () => {
  const [searchParams] = useSearchParams();

  const status = searchParams.get("status") || "open";
  const scope = searchParams.get("scope") || "personal";
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const { data = {}, loading } = useQuery(
    queries.ACCESS_OFFICERS_BY_TENDER_STATUS,
    {
      variables: {
        status,
        scope,
        startDate,
        endDate,
      },
    },
  );

  return {
    accessOfficersByTenderStatus: data?.accessOfficersByTenderStatus,
    loading,
  };
};
