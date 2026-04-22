import { useMutation, useQuery } from "@apollo/client";
import { mutations, queries } from "../../graphql";

export const useSendProposalDocuments = () => {
  const [mutation, { loading, error }] = useMutation(
    mutations.SEND_PROPOSAL_DOCUMENTS,
    {
      refetchQueries: [queries.SUPPLIER_DOCS],
    },
  );

  return {
    mutation,
    loading,
    error,
  };
};

export const useCurrentResponsibleOfficers = (queryOptions) => {
  const { data, loading, error } = useQuery(
    queries.CURRENT_RESPONSIBLE_OFFICERS,
    queryOptions,
  );

  return {
    data: data?.currentSupplier,
    loading,
    error,
  };
};
