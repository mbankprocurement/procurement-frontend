import { useQuery } from "@apollo/client";

export const useFilterOptions = (query, options) => {
  const {
    data = {},
    loading,
    observable: { queryName } = {},
  } = useQuery(query, {
    ...options,
  });

  return { data, loading, queryName };
};
