import { gql } from "@apollo/client";

const EXPORT_SUPPLIERS_REGISTER = gql`
  query exportSuppliersRegister(
    $reportType: String!
    $supplierType: String!
    $supplierIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportSuppliersRegister(
      reportType: $reportType
      supplierType: $supplierType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_SUPPLIERS_REGISTER_ESG = gql`
  query exportSuppliersRegisterESG(
    $reportType: String!
    $supplierType: String!
    $startDate: String
    $endDate: String
  ) {
    exportSuppliersRegisterESG(
      reportType: $reportType
      supplierType: $supplierType
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_SUPPLIERS_TENDERS = gql`
  query exportSuppliersTender(
    $reportType: String!
    $supplierIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportSuppliersTender(
      reportType: $reportType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_SUPPLIERS_TENDERS_DETAIL = gql`
  query exportSuppliersTenderDetail(
    $reportType: String!
    $supplierIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportSuppliersTenderDetail(
      reportType: $reportType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_BUYERS_ACTIVE_TENDERS = gql`
  query exportBuyersActiveTenders(
    $reportType: String!
    $buyerIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportBuyersActiveTenders(
      reportType: $reportType
      buyerIds: $buyerIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_BUYERS_TENDERS = gql`
  query exportBuyersTenders(
    $buyerIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportBuyersTenders(
      buyerIds: $buyerIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const EXPORT_BUYERS_TENDERS_DETAIL = gql`
  query exportBuyersTendersDetail(
    $buyerIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    exportBuyersTendersDetail(
      buyerIds: $buyerIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const PREVIEW_SUPPLIERS_REGISTER = gql`
  query previewSuppliersRegister(
    $reportType: String!
    $supplierType: String!
    $supplierIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    previewSuppliersRegister(
      reportType: $reportType
      supplierType: $supplierType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;
const PREVIEW_SUPPLIERS_REGISTER_ESG = gql`
  query previewSuppliersRegisterESG(
    $reportType: String!
    $supplierType: String!
    $supplierIds: [String]
    $startDate: String
    $endDate: String
  ) {
    previewSuppliersRegisterESG(
      reportType: $reportType
      supplierType: $supplierType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const PREVIEW_SUPPLIERS_TENDER = gql`
  query previewSuppliersTender(
    $reportType: String!
    $supplierIds: [String]
    $startDate: String
    $endDate: String
  ) {
    previewSuppliersTender(
      reportType: $reportType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const PREVIEW_SUPPLIERS_TENDER_DETAIL = gql`
  query previewSuppliersTenderDetail(
    $reportType: String!
    $supplierIds: [String]
    $startDate: String
    $endDate: String
  ) {
    previewSuppliersTenderDetail(
      reportType: $reportType
      supplierIds: $supplierIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const PREVIEW_BUYERS_ACTIVE_TENDERS = gql`
  query previewBuyersActiveTenders(
    $reportType: String!
    $buyerIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    previewBuyersActiveTenders(
      reportType: $reportType
      buyerIds: $buyerIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;
const PREVIEW_BUYERS_TENDERS = gql`
  query previewBuyersTenders(
    $buyerIds: [String]!
    $startDate: String
    $endDate: String
  ) {
    previewBuyersTenders(
      buyerIds: $buyerIds
      startDate: $startDate
      endDate: $endDate
    )
  }
`;

const SUPPLIERS_FOR_REPORT = gql`
  query suppliers_for_report {
    suppliers_for_report {
      _id
      basicInfo {
        name
        registrationNumber
      }
    }
  }
`;

export default {
  EXPORT_SUPPLIERS_REGISTER,
  EXPORT_SUPPLIERS_REGISTER_ESG,
  EXPORT_SUPPLIERS_TENDERS,
  EXPORT_SUPPLIERS_TENDERS_DETAIL,
  EXPORT_BUYERS_ACTIVE_TENDERS,
  EXPORT_BUYERS_TENDERS,
  EXPORT_BUYERS_TENDERS_DETAIL,
  PREVIEW_SUPPLIERS_REGISTER,
  PREVIEW_SUPPLIERS_REGISTER_ESG,
  PREVIEW_SUPPLIERS_TENDER,
  PREVIEW_SUPPLIERS_TENDER_DETAIL,
  PREVIEW_BUYERS_ACTIVE_TENDERS,
  PREVIEW_BUYERS_TENDERS,
  SUPPLIERS_FOR_REPORT,
};
