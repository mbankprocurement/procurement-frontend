import { useQuery, gql } from "@apollo/client";
import { useParams } from "react-router-dom";

const QUERY = gql`
  query tenderProposalsTotalCount($tenderId: String!) {
    tenderProposalsTotalCount(tenderId: $tenderId)
  }
`;

export const useTenderProposalsCount = () => {
  const { id: tenderId } = useParams();
  const { data, loading, error } = useQuery(QUERY, {
    variables: {
      tenderId,
    },
  });

  return {
    count: data?.tenderProposalsTotalCount,
    loading,
    error,
  };
};
