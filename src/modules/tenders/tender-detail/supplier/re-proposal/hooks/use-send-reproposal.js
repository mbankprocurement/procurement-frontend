import { useMutation } from "@apollo/client";
import { queries } from "@/modules/tenders/tender-detail/supplier/graphql";
import operations from "../graphql";

/**
 * Hook for sending a reproposal response
 */
export const useSendReproposal = () => {
  const [mutation, { loading }] = useMutation(operations.SEND_REPROPOSAL, {
    refetchQueries: [queries.GET_MY_TENDER_RESPONSE],
  });

  return {
    sendReproposal: mutation,
    loading,
  };
};
