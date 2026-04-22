import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import { queries } from "../../graphql";

export function useBranchCompanies() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "active";
  const fullCompanyName = searchParams.get("fullCompanyName");
  const minifiedId = searchParams.get("minifiedId");
  const registrationNumber = searchParams.get("registrationNumber");
  const sectorType = searchParams.getAll("sectorType");
  const branchType = searchParams.getAll("branchType");

  const page = parseInt(searchParams.get("page") || 1, 10);
  const perPage = parseInt(searchParams.get("perPage") || 20, 10);
  const sortField = searchParams.get("sortField") || "fullCompanyName";
  const sortDirection = searchParams.get("sortDirection") || "ascend";

  const { data = {}, loading } = useQuery(queries.SYSTEM_COMPANIES, {
    variables: {
      status,
      fullCompanyName,
      minifiedId,
      registrationNumber,
      sectorType,
      branchType,

      page,
      perPage,
      sortField,
      sortDirection,
    },
  });

  const { pagination, results } = data.systemCompanies || {};

  return {
    data: results,
    pagination,
    loading,
  };
}

export function useSystemCompanies(queryOptions) {
  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.SYSTEM_COMPANIES, queryOptions);

  const { pagination, results } = data.systemCompanies || {};

  return {
    data: results,
    pagination,
    loading,
    error,
  };
}
