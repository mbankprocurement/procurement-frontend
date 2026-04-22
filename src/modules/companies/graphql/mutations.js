import { gql } from "@apollo/client";

const companiesConfirmQualificationInfo = gql`
  mutation companiesConfirmQualificationInfo($_id: String, $status: String) {
    companiesConfirmQualificationInfo(_id: $_id, status: $status) {
      _id
    }
  }
`;

const companiesRejectRegistrationInfo = gql`
  mutation companiesRejectRegistrationInfo($_id: String, $content: String!) {
    companiesRejectRegistrationInfo(_id: $_id, content: $content) {
      _id
    }
  }
`;

const companiesSendRegistrationInfo = gql`
  mutation companiesSendRegistrationInfo {
    companiesSendRegistrationInfo {
      _id
    }
  }
`;

const companyProfileImgUpload = gql`
  mutation companyProfileImgUpload($file: [JSON]!) {
    companyProfileImgUpload(file: $file) {
      _id
    }
  }
`;

const DELETE_COMPANY = gql`
  mutation deleteCompany($_id: String!) {
    deleteCompany(_id: $_id) {
      _id
    }
  }
`;

const REFRESH_COMPANY_INFO = gql`
  mutation refreshCompanyInfo($companyId: String!) {
    refreshCompanyInfo(companyId: $companyId) {
      _id
    }
  }
`;

const UPDATE_COMPANY_INFO = gql`
  mutation updateCompanyInfo(
    $basicInfo: CompanyBasicInfoInput!
    $activityInfo: CompanyActivityInfoInput!
    $contactInfo: CompanyContactInfoInput!
  ) {
    updateCompanyInfo(
      basicInfo: $basicInfo
      activityInfo: $activityInfo
      contactInfo: $contactInfo
    ) {
      _id
    }
  }
`;

export const BUYER_CHANGE_COMPANY_EMAIL = gql`
  mutation buyerChangeCompanyEmail($companyId: String!, $newEmail: String!) {
    buyerChangeCompanyEmail(companyId: $companyId, newEmail: $newEmail) {
      _id
    }
  }
`;

export default {
  companiesRejectRegistrationInfo,
  companiesConfirmQualificationInfo,
  companiesSendRegistrationInfo,
  companyProfileImgUpload,
  DELETE_COMPANY,
  REFRESH_COMPANY_INFO,
  UPDATE_COMPANY_INFO,
  BUYER_CHANGE_COMPANY_EMAIL,
};
