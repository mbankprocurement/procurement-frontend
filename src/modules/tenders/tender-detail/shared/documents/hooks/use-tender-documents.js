import { useQuery, gql } from "@apollo/client";
import { useParams } from "react-router-dom";

const QUERY = gql`
  query GET_TENDER_DOCUMENTS($id: ID!) {
    tender(id: $id) {
      _id
      supplierDocs
      buyerDocs
      closeDate
      rfq
    }
  }
`;

export const useTenderDocuments = () => {
  const { id } = useParams();
  const {
    data = {},
    loading,
    error,
  } = useQuery(QUERY, {
    variables: {
      id,
    },
  });

  return {
    tenderDocuments: data?.tender || [],
    loading,
    error,
  };
};
