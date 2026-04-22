import { gql } from "@apollo/client";

export const CREATE_TENDER_REPROPOSAL = gql`
  mutation createTenderReproposal(
    $input: createTenderReproposalInput!
    $tenderId: ID!
  ) {
    createTenderReproposal(input: $input, tenderId: $tenderId) {
      _id
    }
  }
`;

export const EDIT_TENDER_REPROPOSAL = gql`
  mutation editTenderReproposal(
    $input: editTenderReproposalInput!
    $reproposalId: ID!
  ) {
    editTenderReproposal(input: $input, reproposalId: $reproposalId) {
      _id
    }
  }
`;

export const AWARD_REPROPOSAL = gql`
  mutation awardReproposal($input: AwardProposalInput!) {
    awardReproposal(input: $input) {
      _id
    }
  }
`;

export const OPEN_REPROPOSAL = gql`
  mutation openReproposal($tenderId: ID!) {
    openReproposal(tenderId: $tenderId) {
      _id
    }
  }
`;

export const FORFEIT_REPROPOSALS = gql`
  mutation forfeitReproposals($input: ForfeitProposalsInput!) {
    forfeitReproposals(input: $input) {
      _id
    }
  }
`;

export const CREATE_TENDER_INVITATION = gql`
  mutation createTenderInvitation(
    $tenderId: ID!
    $input: TenderInvitationCreateInput!
  ) {
    createTenderInvitation(tenderId: $tenderId, input: $input) {
      _id
    }
  }
`;

const UPDATE_TENDER_INVITATION = gql`
  mutation updateTenderInvitation(
    $_id: ID!
    $input: TenderInvitationUpdateInput!
  ) {
    updateTenderInvitation(_id: $_id, input: $input) {
      _id
    }
  }
`;

const OPEN_INVITATION_PROPOSALS = gql`
  mutation openInvitationProposals($tenderId: ID!) {
    openInvitationProposals(tenderId: $tenderId) {
      _id
    }
  }
`;

export default {
  CREATE_TENDER_REPROPOSAL,
  EDIT_TENDER_REPROPOSAL,
  AWARD_REPROPOSAL,
  OPEN_REPROPOSAL,
  FORFEIT_REPROPOSALS,
  CREATE_TENDER_INVITATION,
  UPDATE_TENDER_INVITATION,
  OPEN_INVITATION_PROPOSALS,
};
