import { gql } from "@apollo/client";

const SupplierProposalsFragment = gql`
  fragment SupplierProposals on TenderResponse {
    _id
    supplier {
      _id
      basicInfo {
        name
        commonaltyKind
      }
      profilePicture
      branchType
      externalInfo
    }
    responseSentDate
    respondedRfq
    respondedDocuments
    responsibleOfficersInfo
    internalFields
    state
    sentDate
    isShortlisted
  }
`;

export default {
  SupplierProposalsFragment,
};
