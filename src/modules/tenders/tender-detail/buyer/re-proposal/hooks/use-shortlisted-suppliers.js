import { useQuery } from "@apollo/client";
import { queries } from "../graphql";

/**
 * Hook to fetch shortlisted suppliers
 * @returns {Object} { shortlistedSuppliers, loading, error }
 */
export const useShortlistedSuppliers = (ids) => {
  const { data, loading, error } = useQuery(queries.SHORTLISTED_SUPPLIERS, {
    variables: { ids },
    skip: !ids,
  });

  return {
    suppliers: data?.companies?.results || [],
    loading,
    error,
  };
};
