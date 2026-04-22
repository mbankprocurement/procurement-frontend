import { gql } from "@apollo/client";

export const TENDER_INVITATION = gql`
  query tenderInvitation($tenderId: ID!) {
    tenderInvitation(tenderId: $tenderId) {
      _id
      invitationLetter
      period
      buyerDocs
      supplierDocs
      rfq
      status
      proposalOpening
      shortlistedSuppliers
      tender
    }
  }
`;

export const REPROPOSAL_DETAIL = gql`
  query reproposalDetail($tenderId: ID!) {
    reproposalDetail(tenderId: $tenderId) {
      _id
      detailedInfo
      shortlistedSuppliers {
        _id
      }
      rfq
      startDate
      endDate
      buyerDocs
      supplierDocs
      isReproposalOpened
      tender {
        _id
      }
    }
  }
`;

export const REPROPOSALS = gql`
  query reproposals($tenderId: ID!) {
    reproposals(tenderId: $tenderId) {
      _id
      state
      respondedRfq
      reproposal
      supplier {
        _id
        basicInfo {
          name
          profilePicture
          commonaltyKind
        }
        externalInfo
        branchType
      }
      responsibleOfficersInfo
      sentDate
      isShortlisted
    }
  }
`;

export const SUPPLIERS_SEND_PROPOSAL = gql`
  query suppliersSendProposal($tenderId: ID!) {
    suppliersSendProposal(tenderId: $tenderId) {
      _id
      basicInfo {
        name
      }
      profilePicture
    }
  }
`;

export const SHORTLISTED_SUPPLIERS = gql`
  query shortlistedSuppliers($ids: [ID!]) {
    companies(ids: $ids) {
      results {
        _id
        basicInfo {
          name
          commonaltyKind
        }
      }
    }
  }
`;

export default {
  REPROPOSAL_DETAIL,
  REPROPOSALS,
  SUPPLIERS_SEND_PROPOSAL,
  SHORTLISTED_SUPPLIERS,

  TENDER_INVITATION,
};
