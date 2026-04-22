import { gql } from "@apollo/client";
import fragments from "./fragments";

export const COMMON_TENDER_QUERY = gql`
  ${fragments.CommonTenderFragment}
  query commonTenderQuery($tenderId: ID!) {
    tenderDetail(tenderId: $tenderId) {
      ...CommonTender
    }
  }
`;

const TENDER_DETAIL_REPORT = gql`
  query exportTenderDetailReport($tenderId: String!) {
    exportTenderDetailReport(tenderId: $tenderId)
  }
`;

export const GET_TENDER = gql`
  ${fragments.TenderBaseFields}
  query getTender($id: ID!) {
    tender(id: $id) {
      ...TenderBaseFields
    }
  }
`;

export default {
  COMMON_TENDER_QUERY,
  TENDER_DETAIL_REPORT,
  GET_TENDER,
};
