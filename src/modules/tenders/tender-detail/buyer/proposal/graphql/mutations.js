import { gql } from "@apollo/client";

const OPEN_PROPOSAL = gql`
  mutation openProposal($tenderId: ID!) {
    openProposal(tenderId: $tenderId) {
      _id
    }
  }
`;

const AWARD_TENDER = gql`
  mutation award($tenderId: String!) {
    award(tenderId: $tenderId) {
      _id
    }
  }
`;

const AWARD_PROPOSAL = gql`
  mutation awardProposal($input: AwardProposalInput!) {
    awardProposal(input: $input) {
      _id
    }
  }
`;

const FORFEIT_PROPOSALS = gql`
  mutation forfeitProposals($input: ForfeitProposalsInput!) {
    forfeitProposals(input: $input) {
      _id
    }
  }
`;

export default {
  OPEN_PROPOSAL,
  AWARD_TENDER,
  AWARD_PROPOSAL,
  FORFEIT_PROPOSALS,
};
