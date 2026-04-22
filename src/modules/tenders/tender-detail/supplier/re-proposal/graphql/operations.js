import { gql } from "@apollo/client";

export const REPROPOSAL_DETAIL = gql`
  query reproposalDetail($tenderId: ID!) {
    reproposalDetail(tenderId: $tenderId) {
      _id
      detailedInfo
      shortlistedSuppliers {
        _id
        basicInfo {
          name
        }
      }
      rfq
      startDate
      endDate
      buyerDocs
      supplierDocs
      isReproposalOpened
    }
  }
`;

export const SUPPLIER_REPROPOSAL = gql`
  query supplierReproposal($tenderId: ID!) {
    supplierReproposal(tenderId: $tenderId)
  }
`;

export const SEND_REPROPOSAL = gql`
  mutation sendReproposal($input: SendReproposalInput!) {
    sendReproposal(input: $input)
  }
`;

export default {
  REPROPOSAL_DETAIL,
  SUPPLIER_REPROPOSAL,
  SEND_REPROPOSAL,
};
