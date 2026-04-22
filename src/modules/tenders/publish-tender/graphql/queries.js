import { gql } from "@apollo/client";

const PARENT_CATEGORIES = gql`
  query ParentCategories {
    parentCategories {
      _id
      name
      code
    }
  }
`;

export const GET_TENDER_TEMPLATES = gql`
  query GetTenderTemplates(
    $page: Int
    $perPage: Int
    $templateName: String
    $templateType: [String]
    $category: [String]
    $sortField: String
    $sortDirection: String
  ) {
    tenderTemplates(
      page: $page
      perPage: $perPage
      templateName: $templateName
      templateType: $templateType
      category: $category
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results {
        _id
        templateName
        templateType
        createdBy {
          _id
          lastName
          firstName
          profilePicture
        }
        createdAt
        usedCount
        category {
          _id
          name
        }
      }
      pagination {
        total
        pages
        page
        perPage
      }
    }
  }
`;

const GET_TENDER_TEMPLATE = gql`
  query GetTenderTemplate($templateId: ID!) {
    tenderTemplate(templateId: $templateId) {
      _id
      templateName
      templateType
      tenderData
      createdBy {
        email
      }
      createdAt
      usedCount
      category {
        _id
        name
      }
    }
  }
`;

export const GET_TOTAL_TENDER_DRAFTS = gql`
  query GetTotalTenderDrafts {
    totalTenderDrafts
  }
`;

export const GET_TOTAL_TENDER_TEMPLATES = gql`
  query GetTotalTenderTemplates {
    totalTenderTemplates
  }
`;

export default {
  PARENT_CATEGORIES,
  GET_TENDER_TEMPLATES,
  GET_TENDER_TEMPLATE,
  GET_TOTAL_TENDER_DRAFTS,
  GET_TOTAL_TENDER_TEMPLATES,
};
