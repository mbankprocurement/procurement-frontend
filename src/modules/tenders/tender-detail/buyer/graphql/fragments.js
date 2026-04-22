import { gql } from "@apollo/client";

export const CommonTenderFragment = gql`
  fragment CommonTender on Tender2 {
    _id
    tenderName
    number
    status
    canceledDate
    canceledAdminEmail
    cancelReason
    innerCancelReason
    procurementMethod
    announceType
    budget
    publishDate
    registerDate
    closeDate
    accessOfficer {
      _id
    }
    subscriber {
      _id
      profilePicture
      fullCompanyName
    }
    isProposalOpened
    proposalOpenedOfficer
    proposalOpenedDate
    tenderInvitation {
      _id
      period
    }
    awardedTotal
  }
`;

const TenderBaseFields = gql`
  fragment TenderBaseFields on Tender {
    _id
    number
    tenderName
    status
    procurementMethod
    announceType

    budget
    rfq
    delivery
    supplierDocs
    buyerDocs
    requirement
    requirements
    common

    accessOfficer {
      _id
      lastName
      firstName
      position
      phoneNumber
    }

    publishDate
    registerDate
    closeDate

    isProposalOpened
    proposalOpenedOfficer
    proposalOpenedDate
    hideContactInfo

    subscriber {
      _id
      fullCompanyName
      profilePicture
    }
    tenderInvitation {
      _id
      period
    }

    cancelReason
    canceledDate
    canceledAdminEmail
    innerCancelReason

    activityCodes
    awardedTotal
    supplierIds
    invitedSuppliers {
      _id
      basicInfo {
        name
      }
    }
  }
`;

export default {
  CommonTenderFragment,
  TenderBaseFields,
};
