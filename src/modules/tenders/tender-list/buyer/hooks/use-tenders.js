import { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";

import { queries } from "../graphql";

const DEFAULTS = {
  STATUS: "open",
  SCOPE: "personal",
  PAGE: 1,
  PER_PAGE: 20,
  SORT_FIELD: "publishDate",
  SORT_DIRECTION: "descend",
};

const parseToInt = (value, fallback) => {
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? fallback : parsed;
};

export const useTenders = () => {
  const [searchParams] = useSearchParams();

  const variables = useMemo(() => {
    return {
      status: searchParams.get("status") || DEFAULTS.STATUS,
      scope: searchParams.get("scope") || DEFAULTS.SCOPE,
      subscriber: searchParams.getAll("subscriber"),
      accessOfficer: searchParams.getAll("accessOfficer"),
      number: searchParams.get("number"),
      tenderName: searchParams.get("tenderName"),
      startDate: searchParams.get("startDate"),
      endDate: searchParams.get("endDate"),
      page: parseToInt(searchParams.get("page"), DEFAULTS.PAGE),
      perPage: parseToInt(searchParams.get("perPage"), DEFAULTS.PER_PAGE),
      sortField: searchParams.get("sortField") || DEFAULTS.SORT_FIELD,
      sortDirection:
        searchParams.get("sortDirection") || DEFAULTS.SORT_DIRECTION,
    };
  }, [searchParams]);

  const { data, loading, error } = useQuery(queries.TENDERS, {
    variables,
  });

  return {
    tenders: data?.tenders?.results || [],
    pagination: data?.tenders?.pagination || { total: 0 },
    loading,
    error,
  };
};
