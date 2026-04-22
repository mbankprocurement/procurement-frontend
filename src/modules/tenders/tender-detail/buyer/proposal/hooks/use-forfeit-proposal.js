import { useMutation } from "@apollo/client";

import { mutations, queries } from "../graphql";

export const useForfeitProposals = () => {
  const [mutation, { loading }] = useMutation(mutations.FORFEIT_PROPOSALS, {
    refetchQueries: [queries.SUPPLIER_PROPOSALS],
  });

  return {
    forfeitProposals: mutation,
    loading,
  };
};
