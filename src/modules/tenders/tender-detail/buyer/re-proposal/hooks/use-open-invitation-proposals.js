import { useMutation } from "@apollo/client";
import { useParams } from "react-router-dom";
import { mutations, queries } from "../graphql";

/**
 * Hook for opening invitation proposals
 * @returns {Object} { openInvitationProposals, loading }
 */
export const useOpenInvitationProposals = () => {
  const { id: tenderId } = useParams();

  const [mutation, { loading }] = useMutation(
    mutations.OPEN_INVITATION_PROPOSALS,
    {
      variables: { tenderId },
      refetchQueries: [queries.REPROPOSALS, queries.TENDER_INVITATION],
    },
  );

  return {
    openInvitationProposals: mutation,
    loading,
  };
};
