import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";

import { GET_SUPPLIER_TENDERS } from "../graphql";

export const useSupplierTenders = () => {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page") || 1, 10);
  const perPage = parseInt(searchParams.get("perPage") || 20, 10);
  const sortField = searchParams.get("sortField");
  const sortDirection = searchParams.get("sortDirection");

  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const status = searchParams.get("status") || "open";
  const number = searchParams.get("number");
  const tenderName = searchParams.get("tenderName");
  const subscriber = searchParams.getAll("subscriber");

  const options = {
    variables: {
      page,
      perPage,
      sortField,
      sortDirection,
      startDate,
      endDate,
      status,
      subscriber,
      number,
      tenderName,
    },
  };

  const { data, loading, error } = useQuery(GET_SUPPLIER_TENDERS, options);

  return { data: data?.myTenders, loading, error };
};
