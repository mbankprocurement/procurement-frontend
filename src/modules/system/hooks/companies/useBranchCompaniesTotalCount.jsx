import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useBranchCompaniesTotalCount = () => {
  const { data = {}, loading } = useQuery(queries.BRANCH_COMPANIES_TOTAL_COUNT);

  return {
    branchCompaniesTotalCount: data.branchCompaniesTotalCount,
    loading,
  };
};
