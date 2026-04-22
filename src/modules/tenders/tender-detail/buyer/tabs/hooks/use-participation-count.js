import { useParams } from "react-router-dom";
import { useQuery, gql } from "@apollo/client";

const QUERY = gql`
  query participationPendingCount($tenderId: String!) {
    participationPendingCount(tenderId: $tenderId)
  }
`;

export const useParticipationCount = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(QUERY, {
    variables: {
      tenderId,
    },
  });

  return {
    count: data?.participationPendingCount,
    loading,
    error,
  };
};
