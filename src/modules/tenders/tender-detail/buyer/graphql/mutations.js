import { gql } from "@apollo/client";

const CANCEL_TENDER = gql`
  mutation cancelTender(
    $tenderId: String!
    $cancelReason: String!
    $innerCancelReason: String
  ) {
    cancelTender(
      tenderId: $tenderId
      cancelReason: $cancelReason
      innerCancelReason: $innerCancelReason
    ) {
      _id
    }
  }
`;

export default {
  CANCEL_TENDER,
};
