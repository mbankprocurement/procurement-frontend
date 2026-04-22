import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";

import { queries } from "../../graphql";
import { useTenderStatus } from "../common/useTenderUtils";

export const useSupplierTenderCounts = () => {
  const status = useTenderStatus() || "open";
  const [searchParams] = useSearchParams();
  const subscriber = searchParams.getAll("subscriber");
  const number = searchParams.get("number");
  const tenderName = searchParams.get("tenderName");
  const responseStats = searchParams.getAll("responseStats");
  const tenderStats = searchParams.getAll("tenderStats");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const { data } = useQuery(queries.SUPPLIER_TENDER_COUNTS, {
    variables: {
      status,
      subscriber,
      number,
      tenderName,
      responseStats,
      tenderStats,
      startDate,
      endDate,
    },
  });
  return data?.supplierTenderCount;
};

export const useSupplierTenders = () => {
  const [searchParams] = useSearchParams();

  const status = useTenderStatus() || "open";

  const subscriber = searchParams.getAll("subscriber");
  const number = searchParams.get("number");
  const tenderName = searchParams.get("tenderName");
  const responseStats = searchParams.getAll("responseStats");
  const tenderStats = searchParams.getAll("tenderStats");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const page = parseInt(searchParams.get("page") || 1, 10);
  const perPage = parseInt(searchParams.get("perPage") || 20, 10);
  const sortField = searchParams.get("sortField") || "publishDate";
  const sortDirection = searchParams.get("sortDirection") || "descend";

  const { data, loading, error } = useQuery(queries.SUPPLIER_TENDERS, {
    variables: {
      status,
      subscriber,
      number,
      tenderName,
      responseStats,
      tenderStats,
      startDate,
      endDate,

      page,
      perPage,
      sortField,
      sortDirection,
    },
  });

  return {
    data: data?.supplierTenders2,
    loading,
    error,
  };
};
