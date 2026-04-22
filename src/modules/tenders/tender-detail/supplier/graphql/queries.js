import { gql } from "@apollo/client";
import fragments from "./fragments";

const GET_TENDER = gql`
  ${fragments.TenderBaseFields}
  query getTender($id: ID!) {
    tender(id: $id) {
      ...TenderBaseFields
    }
  }
`;

const GET_MY_TENDER_RESPONSE = gql`
  query getMyTenderResponse($tenderId: ID!) {
    myTenderResponse(tenderId: $tenderId) {
      _id
      state
      respondedDocuments
      respondedRfq
      responsibleOfficersInfo
      isShortlisted
      reproposal
    }
  }
`;

export default {
  GET_TENDER,
  GET_MY_TENDER_RESPONSE,
};
