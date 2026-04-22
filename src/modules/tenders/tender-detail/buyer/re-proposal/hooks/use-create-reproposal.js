import { useMutation } from "@apollo/client";
import { mutations, queries } from "../graphql";
import { COMMON_TENDER_QUERY } from "../../graphql/queries";

/**
 * Hook for creating a new reproposal
 * @returns {Object} { createReproposal, loading }
 */
export const useCreateReproposal = () => {
  const [mutation, { loading }] = useMutation(
    mutations.CREATE_TENDER_REPROPOSAL,
    {
      refetchQueries: [queries.REPROPOSAL_DETAIL, COMMON_TENDER_QUERY],
    },
  );

  return {
    createReproposal: mutation,
    loading,
  };
};
