import { useMutation } from "@apollo/client";
import { mutations, queries } from "../graphql";

/**
 * Hook for awarding or rejecting a reproposal
 * @returns {Object} { awardReproposal, loading }
 */
export const useAwardReproposal = () => {
  const [mutation, { loading }] = useMutation(mutations.AWARD_REPROPOSAL, {
    refetchQueries: [queries.REPROPOSALS],
  });

  return {
    awardReproposal: mutation,
    loading,
  };
};
