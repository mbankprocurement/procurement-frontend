import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../../graphql";

export const usePendingTenderMessages = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(
    queries.PENDING_TENDER_MESSAGES_COUNT,
    {
      variables: {
        tenderId,
      },
    },
  );

  return {
    count: data?.pendingTenderMessagesCount,
    loading,
    error,
  };
};
