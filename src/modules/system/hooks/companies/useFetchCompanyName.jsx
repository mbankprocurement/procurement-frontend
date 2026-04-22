import { useLazyQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useFetchCompanyName = () => {
  const [fetchCompanyName, { loading }] = useLazyQuery(
    queries.FETCH_COMPANY_NAME,
  );

  return {
    fetchCompanyName,
    loading,
  };
};
