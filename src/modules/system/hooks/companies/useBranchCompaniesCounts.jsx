import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import { queries } from "../../graphql";

export default function useBranchCompaniesCounts() {
  const [searchParams] = useSearchParams();
  const fullCompanyName = searchParams.get("fullCompanyName");
  const minifiedId = searchParams.get("minifiedId");
  const registrationNumber = searchParams.get("registrationNumber");
  const sectorType = searchParams.getAll("sectorType");
  const branchType = searchParams.getAll("branchType");

  const { data = {}, loading } = useQuery(queries.BRANCH_COMPANIES_COUNTS, {
    variables: {
      fullCompanyName,
      minifiedId,
      registrationNumber,
      sectorType,
      branchType,
    },
  });

  const brachCompaniesCounts = data.branchCompaniesCounts || {};

  return {
    brachCompaniesCounts,
    loading,
  };
}
