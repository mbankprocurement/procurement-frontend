import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch list of supplier reproposals for a tender
 * @returns {Object} { reproposals, loading, error }
 */
export const useReproposals = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.REPROPOSALS, {
    variables: { tenderId },
    skip: !tenderId,
  });

  return {
    reproposals: data?.reproposals || [],
    loading,
    error,
  };
};
