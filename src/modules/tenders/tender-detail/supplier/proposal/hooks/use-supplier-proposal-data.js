import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { gql } from "@apollo/client";

const SUPPLIER_DOCS_QUERY = gql`
  query SupplierDocs($tenderId: ID!) {
    supplierTenderResponse(tenderId: $tenderId) {
      _id
      state
      respondedDocuments
      respondedRfq
      responsibleOfficersInfo
    }
    supplierTenderDetail(tenderId: $tenderId) {
      _id
      supplierDocs
      rfq
    }
  }
`;

/**
 * Hook to fetch supplier proposal data
 */
export const useSupplierProposalData = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(SUPPLIER_DOCS_QUERY, {
    variables: { tenderId },
  });

  const response = data?.supplierTenderResponse;
  const tenderDetail = data?.supplierTenderDetail;

  // Merge responded docs with tender supplier docs
  const documents =
    response?.respondedDocuments?.length > 0
      ? response.respondedDocuments
      : tenderDetail?.supplierDocs || [];

  // Use responded RFQ if exists, otherwise use tender RFQ
  const rfq = response?.respondedRfq || tenderDetail?.rfq || null;

  return {
    documents,
    rfq,
    tenderResponseState: response?.state,
    responsibleOfficersInfo: response?.responsibleOfficersInfo,
    loading,
    error,
  };
};
