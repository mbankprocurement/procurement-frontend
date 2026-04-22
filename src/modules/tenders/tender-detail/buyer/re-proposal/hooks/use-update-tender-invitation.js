import { useMutation } from "@apollo/client";
import { mutations, queries } from "../graphql";
import { COMMON_TENDER_QUERY } from "../../graphql/queries";

/**
 * Hook for updating tender invitation
 * @returns {Object} { updateTenderInvitation, loading }
 */
export const useUpdateTenderInvitation = () => {
  const [mutation, { loading }] = useMutation(
    mutations.UPDATE_TENDER_INVITATION,
    {
      refetchQueries: [queries.REPROPOSAL_DETAIL, COMMON_TENDER_QUERY],
    },
  );

  return {
    updateTenderInvitation: mutation,
    loading,
  };
};
