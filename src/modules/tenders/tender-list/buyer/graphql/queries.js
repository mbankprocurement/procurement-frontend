import { gql } from "@apollo/client";

const TENDERS = gql`
  query tenders(
    $status: String
    $scope: String
    $subscriber: [String]
    $number: String
    $tenderName: String
    $accessOfficer: [String]
    $startDate: String
    $endDate: String
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    tenders(
      status: $status
      scope: $scope
      subscriber: $subscriber
      number: $number
      tenderName: $tenderName
      accessOfficer: $accessOfficer
      startDate: $startDate
      endDate: $endDate
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results {
        _id
        subscriber {
          fullCompanyName
          profilePicture
        }
        accessOfficer {
          firstName
          lastName
        }
        number
        tenderName

        budget

        publishDate
        registerDate
        closeDate

        isProposalOpened
        proposalOpenedDate
        evaluationDuration

        stats {
          totalResponses
          pendingResponses
          confirmedResponses
          rejectedResponses
          proposalCount
          totalMessages
          unreadMessages
          totalAwardedAmount
          totalAwardedCurrency
        }
        supplierCount
        winnersCount
        notAwardedCount
      }
      pagination {
        page
        perPage
        total
        pages
      }
    }
  }
`;

const SUBSCRIBERS_BY_TENDER_STATUS = gql`
  query subscribersByTenderStatus(
    $status: String!
    $scope: String!
    $startDate: String
    $endDate: String
  ) {
    subscribersByTenderStatus(
      status: $status
      scope: $scope
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const ACCESS_OFFICERS_BY_TENDER_STATUS = gql`
  query accessOfficersByTenderStatus(
    $status: String!
    $scope: String!
    $startDate: String
    $endDate: String
  ) {
    accessOfficersByTenderStatus(
      status: $status
      scope: $scope
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

export default {
  TENDERS,
  SUBSCRIBERS_BY_TENDER_STATUS,
  ACCESS_OFFICERS_BY_TENDER_STATUS,
};
