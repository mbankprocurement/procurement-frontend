import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useCompanyHistory = (companyId) => {
  const { data = {}, loading } = useQuery(queries.BRANCH_COMPANY_HISTORY, {
    variables: {
      companyId,
    },
  });

  return {
    branchCompanyHistory: data.branchCompanyHistory,
    loading,
  };
};
