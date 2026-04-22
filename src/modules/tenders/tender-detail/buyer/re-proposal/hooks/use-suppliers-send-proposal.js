import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch suppliers eligible for reproposal
 * @returns {Object} { suppliersSendProposal, loading, error }
 */
export const useSuppliersSendProposal = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.SUPPLIERS_SEND_PROPOSAL, {
    variables: { tenderId },
    skip: !tenderId,
  });

  return {
    suppliersSendProposal: data?.suppliersSendProposal || [],
    loading,
    error,
  };
};
