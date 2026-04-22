import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import operations from "../graphql";

/**
 * Hook to fetch supplier's reproposal data
 */
export const useSupplierReproposal = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(operations.SUPPLIER_REPROPOSAL, {
    variables: { tenderId },
    skip: !tenderId,
  });

  return {
    reproposal: data?.supplierReproposal,
    loading,
    error,
  };
};
