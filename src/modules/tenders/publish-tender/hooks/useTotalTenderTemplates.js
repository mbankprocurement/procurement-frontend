import { useQuery } from "@apollo/client";
import queries from "../graphql/queries";

export const useTotalTenderTemplates = () => {
  const { data, loading, error } = useQuery(
    queries.GET_TOTAL_TENDER_TEMPLATES,
    {
      fetchPolicy: "network-only",
    },
  );

  return {
    totalTenderTemplates: data?.totalTenderTemplates || 0,
    loading,
    error,
  };
};
