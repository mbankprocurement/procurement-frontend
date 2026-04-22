import { useQuery } from "@apollo/client";
import queries from "../graphql/queries";

export const useTotalTenderDrafts = () => {
  const { data, loading, error } = useQuery(queries.GET_TOTAL_TENDER_DRAFTS, {
    fetchPolicy: "network-only",
  });

  return {
    totalTenderDrafts: data?.totalTenderDrafts || 0,
    loading,
    error,
  };
};
