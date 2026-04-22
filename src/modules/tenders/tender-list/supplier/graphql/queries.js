import { gql } from "@apollo/client";

export const GET_SUPPLIER_TENDERS = gql`
  query GetSupplierTenders(
    $page: Int
    $perPage: Int
    $startDate: Date
    $endDate: Date
    $sortField: String
    $sortDirection: String
    $status: String!
    $number: String
    $tenderName: String
    $subscriber: [String]
  ) {
    myTenders(
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
      startDate: $startDate
      endDate: $endDate
      status: $status
      number: $number
      tenderName: $tenderName
      subscriber: $subscriber
    ) {
      results {
        _id
        status
        responseStatus
        subscriber {
          fullCompanyName
          profilePicture
        }
        number
        tenderName
        publishDate
        registerDate
        closeDate
        untilCloseDate
      }
      pagination {
        page
        perPage
        total
      }
    }
  }
`;

export const GET_SUBSCRIBERS_BY_TENDER_STATUS = gql`
  query GetSubscribersByTenderStatus($status: String!) {
    myTenderSubscribers(status: $status) {
      _id
      fullCompanyName
      profilePicture
    }
  }
`;
