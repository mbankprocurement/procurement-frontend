import { useMutation } from "@apollo/client";
import { mutations, queries } from "../graphql";

/**
 * Hook for marking reproposals as not awarded (forfeit)
 * @returns {Object} { forfeitReproposals, loading }
 */
export const useForfeitReproposals = () => {
  const [mutation, { loading }] = useMutation(mutations.FORFEIT_REPROPOSALS, {
    refetchQueries: [queries.REPROPOSALS],
  });

  return {
    forfeitReproposals: mutation,
    loading,
  };
};
