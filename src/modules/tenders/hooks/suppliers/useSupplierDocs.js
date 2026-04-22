import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

import { queries } from "../../graphql";

export const useSupplierDocs = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.SUPPLIER_DOCS, {
    variables: {
      tenderId,
    },
  });

  return {
    data: data?.supplierDocs,
    loading,
    error,
  };
};
