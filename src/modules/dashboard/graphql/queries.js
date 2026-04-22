import { gql } from "@apollo/client";

const tenderRecords = gql`
  query tenderRecords(
    $branchCompanyId: [String]
    $startDate: String
    $endDate: String
    $status: String
    $sectorType: String
  ) {
    tenderRecords(
      branchCompanyId: $branchCompanyId
      startDate: $startDate
      endDate: $endDate
      status: $status
      sectorType: $sectorType
    )
  }
`;
const supplierTenderRecords = gql`
  query supplierTenderRecords {
    supplierTenderRecords
  }
`;

const companiesRecords = gql`
  query companiesRecords {
    companiesRecords
  }
`;
const companiesRecordsDetail = gql`
  query companiesRecordsDetail($status: String, $requireEsg: Boolean) {
    companiesRecordsDetail(status: $status, requireEsg: $requireEsg)
  }
`;

const branchCompaniesRecords = gql`
  query branchCompaniesRecords($companyIds: [String], $sectorType: String) {
    branchCompaniesRecords(companyIds: $companyIds, sectorType: $sectorType)
  }
`;

const usersRecords = gql`
  query usersRecords {
    usersRecords
  }
`;

const CURRENT_BUYER_TENDER_RECORDS = gql`
  query currentBuyerTenderRecords(
    $startDate: String
    $endDate: String
    $companyIds: [String]
    $sectorType: String
  ) {
    currentBuyerTenderRecords(
      startDate: $startDate
      endDate: $endDate
      companyIds: $companyIds
      sectorType: $sectorType
    )
  }
`;

const CURRENT_USER_TENDER_RECORDS = gql`
  query currentUserTenderRecords(
    $startDate: String
    $endDate: String
    $userIds: [String]
    $companyIds: [String]
    $sectorType: String
  ) {
    currentUserTenderRecords(
      startDate: $startDate
      endDate: $endDate
      userIds: $userIds
      companyIds: $companyIds
      sectorType: $sectorType
    )
  }
`;
const TENDERS_MIDDLE_DAYS = gql`
  query tendersMiddleDays(
    $startDate: String
    $endDate: String
    $companyIds: [String]
    $sectorType: String
  ) {
    tendersMiddleDays(
      startDate: $startDate
      endDate: $endDate
      companyIds: $companyIds
      sectorType: $sectorType
    )
  }
`;

export const COMPANY_ACCOUNT_STATUS = gql`
  query companyAccountStatus {
    companyAccountStatus
  }
`;

const SUPPLIER_TENDER_RESPONSE_COUNTS = gql`
  query supplierTenderResponseCounts($year: Int) {
    supplierTenderResponseCounts(year: $year)
  }
`;

export default {
  tenderRecords,
  companiesRecords,
  companiesRecordsDetail,
  branchCompaniesRecords,
  usersRecords,
  supplierTenderRecords,
  CURRENT_BUYER_TENDER_RECORDS,
  CURRENT_USER_TENDER_RECORDS,
  TENDERS_MIDDLE_DAYS,
  COMPANY_ACCOUNT_STATUS,
  SUPPLIER_TENDER_RESPONSE_COUNTS,
};
