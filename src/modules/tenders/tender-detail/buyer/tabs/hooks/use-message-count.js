import { useQuery, gql } from "@apollo/client";
import { useParams } from "react-router-dom";

const QUERY = gql`
  query pendingTenderMessagesCount($tenderId: String!) {
    pendingTenderMessagesCount(tenderId: $tenderId)
  }
`;

export const useMessageCount = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(QUERY, {
    variables: {
      tenderId,
    },
  });

  return {
    count: data?.pendingTenderMessagesCount,
    loading,
    error,
  };
};
