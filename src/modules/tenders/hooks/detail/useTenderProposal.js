import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useTenderProposal = (tenderId) => {
  const { data, loading, error } = useQuery(queries.TENDER_PROPOSAL_DETAIL, {
    variables: {
      tenderId,
    },
  });

  return {
    proposalDetail: data?.tenderProposalDetail || {},
    loading,
    error,
  };
};
