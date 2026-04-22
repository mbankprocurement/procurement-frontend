import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";

export const useCancelTender = () => {
  const [cancelTenderMutation, { loading, error }] = useMutation(
    mutations.CANCEL_TENDER,
    {
      update: (cache, payload) =>
        cache.evict(cache.identify(payload.data.cancelTender)),
    },
  );

  return {
    cancelTender: cancelTenderMutation,
    loading,
    error,
  };
};
