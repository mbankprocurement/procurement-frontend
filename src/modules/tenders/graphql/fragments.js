import { gql } from "@apollo/client";

const TenderDetailFragment = gql`
  fragment TenderDetail on Tender {
    _id
    tenderName
    activityCodes
    procurementMethod
    announceType
    budget
    delivery
    common
    requirement
    requirements
    supplierDocs
    buyerDocs
    supplierIds
    invitedSuppliers {
      _id
      basicInfo {
        name
      }
    }
    hideContactInfo

    publishDate
    registerDate
    closeDate

    subscriber {
      _id
      profilePicture
      fullCompanyName
    }
    accessOfficer {
      _id
      lastName
      firstName
      position
      phoneNumber
    }
    rfq
  }
`;

const CommonTenderFieldsFragment = gql`
  fragment CommonTenderFields on Tender2 {
    _id
    tenderName
    number
    status
    closeDate
    accessOfficer {
      _id
    }
    subscriber {
      _id
      profilePicture
      fullCompanyName
    }
    cancelReason
    canceledAdminEmail
    canceledDate
    innerCancelReason
    isProposalOpened
    reproposal {
      _id
    }
  }
`;

const TenderInvitationFragment = gql`
  fragment TenderInvitation on Tender2 {
    _id
    subscriber {
      _id
      profilePicture
      fullCompanyName
    }
    accessOfficer {
      _id
      lastName
      firstName
      position
      phoneNumber
    }
    delivery
    activityCodes
    procurementMethod
    announceType
    publishDate
    registerDate
    closeDate
    common
    requirement
    requirements
    budget
    hideContactInfo
  }
`;

const TenderDocumentsFragment = gql`
  fragment TenderDocuments on Tender2 {
    _id
    supplierDocs
    buyerDocs
    closeDate
    rfq
  }
`;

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
    }
    responseSentDate
    respondedRfq
    respondedDocuments
    responsibleOfficersInfo
    internalFields
    state
    sentDate
  }
`;

export default {
  CommonTenderFieldsFragment,
  TenderInvitationFragment,
  TenderDocumentsFragment,
  TenderDetailFragment,
  SupplierProposalsFragment,
};
