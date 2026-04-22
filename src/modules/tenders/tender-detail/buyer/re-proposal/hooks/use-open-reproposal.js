import { useMutation } from "@apollo/client";
import { useParams } from "react-router-dom";
import { mutations, queries } from "../graphql";

/**
 * Hook for opening reproposal submissions
 * @returns {Object} { openReproposal, loading }
 */
export const useOpenReproposal = () => {
  const { id: tenderId } = useParams();

  const [mutation, { loading }] = useMutation(mutations.OPEN_REPROPOSAL, {
    variables: { tenderId },
    refetchQueries: [queries.REPROPOSALS, queries.REPROPOSAL_DETAIL],
  });

  return {
    openReproposal: mutation,
    loading,
  };
};
