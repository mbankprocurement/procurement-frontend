import { gql } from "@apollo/client";

const commonFields = `
  _id
  title
  description
  communicationScore
  deliveryScore
  priceScore
  qualityScore
  timeScore
  companyId
  status
  createdUserId
  createdAt
  currentUserCommented
  createdUser {
    _id
    firstName
    lastName
    position
    email
    phoneNumber
    responsibleCompanies {
      fullCompanyName
    }
    profilePicture
  }
  documents
  likes {
    userId
  }
  totalComments
`;

export const EVALUATIONS = gql`
  query evaluations(
    $status: [String]
    $mine: Boolean
    $search: String
    $userIds: [String]
    $companyIds: [String]
    $dateRange: [Date]
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: Int
  ) {
    evaluations(
      status: $status
      mine: $mine
      search: $search
      userIds: $userIds
      companyIds: $companyIds
      dateRange: $dateRange
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      _id
      communicationScore
      deliveryScore
      priceScore
      qualityScore
      timeScore
      status
      description
      documents
      createdAt
      title
      currentUserCommented
      likes {
        userId
      }
      totalComments
      createdUser {
        _id
        firstName
        lastName
        email
        phoneNumber
        profilePicture
        position
        responsibleCompanies {
          fullCompanyName
        }
      }
      checkedUser {
        email
      }
      checkedAt
      company {
        _id
        basicInfo {
          name
          registrationNumber
        }
        profilePicture
        avgRating
        totalRating
      }
    }
  }
`;

export const EVALUATIONS_BY_COMPANY = gql`
  query evaluationsByCompany($companyId: String!, $page: Int, $perPage: Int, $sortField: String, $sortDirection: Int) {
    evaluationsByCompany(companyId: $companyId, page: $page, perPage: $perPage, sortField: $sortField, sortDirection: $sortDirection) {
      ${commonFields}
    }
  }
`;

export const EVALUATION_DETAIL = gql`
  query evaluationDetail($_id: String!) {
    evaluationDetail(_id: $_id) {
      _id
      title
      communicationScore
      deliveryScore
      priceScore
      qualityScore
      timeScore
      createdAt
      description
      documents
      status
      rejectReason
      checkedAt
      likes {
        userId
      }
      totalComments
      checkedUser {
        _id
        email
      }
      createdUser {
        _id
        firstName
        lastName
        email
        responsibleCompanies {
          fullCompanyName
        }
        profilePicture
      }
      company {
        basicInfo {
          name
        }
        _id
      }
    }
  }
`;

export const EVALUATIONS_COUNT_BY_COMPANY = gql`
  query evaluationsTotalCountByCompany($companyId: String!) {
    evaluationsTotalCountByCompany(companyId: $companyId)
  }
`;

export const COUNT_EVALUATIONS = gql`
  query countEvaluations(
    $status: [String]
    $mine: Boolean
    $search: String
    $userIds: [String]
    $companyIds: [String]
    $dateRange: [Date]
  ) {
    countEvaluations(
      status: $status
      mine: $mine
      search: $search
      userIds: $userIds
      companyIds: $companyIds
      dateRange: $dateRange
    )
  }
`;

export const COMMENTS = gql`
  query comments($evaluationId: String!) {
    comments(evaluationId: $evaluationId) {
      _id
      text
      createdAt
      userId
      likesCount
      isUserLiked
      createdUser {
        _id
        firstName
        lastName
        position
        phoneNumber
        email
        responsibleCompanies {
          fullCompanyName
        }
        profilePicture
      }
    }
  }
`;

export const USERS_WITH_EVALUATIONS = gql`
  query usersWithEvaluations($mine: Boolean) {
    usersWithEvaluations(mine: $mine) {
      _id
      firstName
      lastName
    }
  }
`;

export const BRANCH_COMPANIES_WITH_EVALUATIONS = gql`
  query branchCompaniesWithEvaluations($mine: Boolean) {
    branchCompaniesWithEvaluations(mine: $mine) {
      _id
      fullCompanyName
    }
  }
`;

export default {
  EVALUATIONS,
  EVALUATION_DETAIL,
  EVALUATIONS_BY_COMPANY,
  EVALUATIONS_COUNT_BY_COMPANY,
  COUNT_EVALUATIONS,
  COMMENTS,
  USERS_WITH_EVALUATIONS,
  BRANCH_COMPANIES_WITH_EVALUATIONS,
};
