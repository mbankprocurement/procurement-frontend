import { useMutation } from "@apollo/client";

import { mutations, queries } from "../graphql";

export const useAwardProposal = () => {
  const [mutation, { loading }] = useMutation(mutations.AWARD_PROPOSAL, {
    refetchQueries: [queries.SUPPLIER_PROPOSALS],
  });

  return {
    awardProposal: mutation,
    loading,
  };
};
