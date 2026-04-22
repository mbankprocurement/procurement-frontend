import { useMutation } from "@apollo/client";
import { mutations, queries } from "../graphql";

/**
 * Hook for creating a new reproposal
 * @returns {Object} { createReproposal, loading }
 */
export const useEditReproposal = () => {
  const [mutation, { loading }] = useMutation(
    mutations.EDIT_TENDER_REPROPOSAL,
    {
      refetchQueries: [queries.REPROPOSAL_DETAIL],
    },
  );

  return {
    editReproposal: mutation,
    loading,
  };
};
