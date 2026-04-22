import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../../graphql";

export const useTenderProposalsCount = () => {
  const { id: tenderId } = useParams();
  const { data, loading, error } = useQuery(
    queries.TENDER_PROPOSALS_TOTAL_COUNT,
    {
      variables: {
        tenderId,
      },
    },
  );

  return {
    count: data?.tenderProposalsTotalCount,
    loading,
    error,
  };
};
