import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

export const useSupplierProposals = () => {
  const tenderId = useParams().id;
  const { data, loading, error } = useQuery(queries.SUPPLIER_PROPOSALS, {
    variables: {
      tenderId,
    },
  });

  return {
    proposals: data?.supplierProposals,
    loading,
    error,
  };
};
