import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import dayjs from "dayjs";

import { queries } from "../graphql";

export const useSupplierTenderResponseCounts = () => {
  const [searchParams] = useSearchParams();

  const yearParam = parseInt(
    searchParams.get("year") || dayjs(new Date()).year(),
    10,
  );

  const { data, loading, error } = useQuery(
    queries.SUPPLIER_TENDER_RESPONSE_COUNTS,
    {
      variables: {
        year: yearParam,
      },
    },
  );

  return {
    data: data?.supplierTenderResponseCounts,
    loading,
    error,
  };
};
