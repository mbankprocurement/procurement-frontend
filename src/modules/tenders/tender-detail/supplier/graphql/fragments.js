import { gql } from "@apollo/client";

const TenderBaseFields = gql`
  fragment TenderBaseFields on Tender {
    _id
    number
    tenderName
    status
    procurementMethod
    announceType

    budget

    publishDate
    registerDate
    closeDate

    isProposalOpened
    proposalOpenedOfficer
    proposalOpenedDate

    supplierDocs
    rfq

    subscriber {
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
  }
`;

export default {
  TenderBaseFields,
};
