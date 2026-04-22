import { gql } from "@apollo/client";

const _genericParams = {
  $search: "String",
  $filter: "String",
  $typeOfCompany: "[String]",
  $categoryCode: "String",
  $page: "Int",
  $perPage: "Int",
  $sortDirection: "String",
  $sortField: "String",
};

const generateGQLParams = (params) => {
  let gqlParams = "";
  let innerGqlParams = "";
  for (const [key, value] of Object.entries(params)) {
    if (value) {
      gqlParams += `${key}: ${value}, `;
      innerGqlParams += `${key.replace("$", "")}: ${key},`;
    }
  }

  return [gqlParams, innerGqlParams];
};

const [genericParams, genericValues] = generateGQLParams(_genericParams);

const basicInfoFields = `
    registrationNumber,
    enName,
    mnName,
    commonaltyKind,
    isVatPayer,
    totalNumberOfEmployees,
    certificateOfRegistration,
    specialPermitInfo,
    distributorCertificationInfo,
    shareholders,
    profilePicture,
    status
    otherInfo
    name

    # sole traders info
    familyName
    surname
    firstname
    dateOfBirth
    gender
    identityCardFace
    identityCardBack
    soleTraderWithDisability
`;

const ebarimtApiInfoFields = `
    vatpayerRegisteredDate
    name
    vatpayer
    registrationNumber
`;

const activityInfoFields = `
  activityCodes 
  isSubscribedToAll
  # sole traders info
  activityDescription
  activityDate
  description
`;

const contactInfoFields = `
  addressInfo {
    city
    district
    apartment
    khoroo
  }
  ceoInfo {
    email
    name
    phoneNumber
    role
    surname
  }
  responsibleOfficersInfo {
    email
    name
    phoneNumber
    role
    surname
  }
  emails
  phoneNumbers
`;

const registrationFields = `
  _id
  basicInfo {
    ${basicInfoFields}
  }
  ebarimtApiInformations {
    ${ebarimtApiInfoFields}
  }
  activityInfo {
    ${activityInfoFields}
  }
  contactInfo {
    ${contactInfoFields}
  }
`;
export const currentSupplier = gql`
  query currentSupplier {
    currentSupplier {
      ${registrationFields}
      isSentRegistrationInfo
      qualificationInfo
      registrationRejectionInfo
      lastModifiedBySupplierDate
      lastModifiedByAdminDate
      createdDate
      rejectedDate
      qualificationInfoDate
      qualificationAdmin
      profilePicture
      isSoleTrader
      externalInfo
      softRejectReason
    }
  }
`;
export const companyByUser = gql`
  query companyByUser {
    companyByUser {
      ${registrationFields}
      isSentRegistrationInfo
      qualificationInfo
      registrationRejectionInfo
      lastModifiedBySupplierDate
      lastModifiedByAdminDate
      createdDate
      softRejectReason
    }
  }
`;

export const companies = gql`
  query companies($type: String, $page: Int, $perPage: Int, $search: String, $source: String, $filter: String, $typeOfCompany: [String], $categoryCode: String) {
    companies(
      type: $type, 
      page: $page, 
      perPage: $perPage, 
      search: $search, 
      source: $source, 
      filter: $filter, 
      typeOfCompany: $typeOfCompany, 
      categoryCode: $categoryCode) {
      _id
      ${registrationFields}
      isSentRegistrationInfo
      lastModifiedBySupplierDate
      lastModifiedByAdminDate
      qualificationInfo
      typeOfCompany
      createdDate
      qualificationAdmin
      branchType
    }
  }
`;

const companyDetail = gql`
  query companyDetail($_id: String!) {
    companyDetail(_id: $_id) {
      ${registrationFields}
      qualificationInfo
      registrationRejectionInfo
      lastModifiedBySupplierDate
      lastModifiedByAdminDate
      rejectedDate
      createdDate
      qualificationInfoDate
      qualificationAdmin
      branchType
      profilePicture
      isSoleTrader
      softRejectReason
      externalInfo
    }
  }
`;

const companiesCounts = gql`
  query companiesCounts(${genericParams}) {
    companiesCounts(${genericValues})
  }
`;

const COMPANY_ACCOUNT_STATUS_BY_ID = gql`
  query companyAccountStatusById($_id: String!) {
    companyAccountStatusById(_id: $_id)
  }
`;

const exportCompanies = `
  query companiesExport {
    companiesExport
  }
`;

const COMPANY_CHANGE_REQUEST = gql`
  query companyChangeRequest($companyId: String!) {
    companyChangeRequest(companyId: $companyId)
  }
`;

const COMPANY_TENDER_COUNTS_BY_ID = gql`
  query tenderCountsById(
    $companyId: String!
    $subscriberIds: [String]
    $tenderStats: [String]
    $state: [String]
    $tenderName: String
    $number: String
  ) {
    tenderCountsById(
      companyId: $companyId
      subscriberIds: $subscriberIds
      tenderStats: $tenderStats
      state: $state
      tenderName: $tenderName
      number: $number
    )
  }
`;

const COMPANY_TENDER_HISTORY_BY_ID = gql`
  query tenderHistoryById(
    $page: Int
    $perPage: Int
    $companyId: String!
    $subscriberIds: [String]
    $tenderStats: [String]
    $state: [String]
    $tenderName: String
    $number: String
    $sortField: String
    $sortDirection: String
  ) {
    tenderHistoryById(
      page: $page
      perPage: $perPage
      companyId: $companyId
      subscriberIds: $subscriberIds
      tenderStats: $tenderStats
      state: $state
      tenderName: $tenderName
      number: $number
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results
      pagination {
        page
        perPage
        total
        pages
      }
    }
  }
`;

const SUBSCRIBERS_BY_COMPANY_ID = gql`
  query subscribersByCompany($companyId: String!) {
    subscribersByCompany(companyId: $companyId)
  }
`;

const COMPANIES_LIST = gql`
  query companiesList(${genericParams}) {
    companiesList(${genericValues}) {
      results {
        _id
        typeOfCompany
        qualificationInfo
        basicInfo {
          name
          registrationNumber
          soleTraderWithDisability
          otherInfo
          gender
          commonaltyKind
        }
        lastModifiedByAdminDate
        qualificationAdmin
        lastModifiedBySupplierDate
        softRejectReason
        branchType
        profilePicture
        isSoleTrader
        externalInfo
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

const CHECK_EMAIL_CHANGE = gql`
  query checkEmailChange($companyId: String!) {
    checkEmailChange(companyId: $companyId)
  }
`;

export default {
  companies,
  companyDetail,
  currentSupplier,
  companyByUser,
  companiesCounts,
  COMPANY_ACCOUNT_STATUS_BY_ID,

  COMPANY_TENDER_COUNTS_BY_ID,
  COMPANY_TENDER_HISTORY_BY_ID,
  SUBSCRIBERS_BY_COMPANY_ID,

  //export files
  exportCompanies,
  COMPANY_CHANGE_REQUEST,
  COMPANIES_LIST,
  CHECK_EMAIL_CHANGE,
};
