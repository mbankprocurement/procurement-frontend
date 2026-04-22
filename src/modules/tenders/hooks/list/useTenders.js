import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";

import { queries } from "../../graphql";

export const useTenders = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";

  const scope = searchParams.get("scope") || "personal";
  const subscriber = searchParams.getAll("subscriber");
  const number = searchParams.get("number");
  const tenderName = searchParams.get("tenderName");
  const accessOfficer = searchParams.getAll("accessOfficer");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const page = parseInt(searchParams.get("page") || 1, 10);
  const perPage = parseInt(searchParams.get("perPage") || 20, 10);
  const sortField = searchParams.get("sortField") || "publishDate";
  const sortDirection = searchParams.get("sortDirection") || "descend";

  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.TENDERS, {
    variables: {
      status,
      scope,
      subscriber,
      tenderName,
      accessOfficer,
      number,
      startDate,
      endDate,
      page,
      perPage,
      sortField,
      sortDirection,
    },
  });

  return {
    tenders: data.tenders?.results,
    loading,
    error,
    pagination: data.tenders?.pagination,
  };
};
