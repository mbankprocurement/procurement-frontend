import { gql } from "@apollo/client";

const userFields = `
  _id
  email
  isActive
  role
  firstName
  lastName
  username
  responsibleCompanyIds
  qualificationInfo
  isSupplier
  soleTrader
  companyId
  profilePicture
  gender
`;

const ebarimtData = gql`
  query ebarimtData($registrationNumber: String) {
    ebarimtData(registrationNumber: $registrationNumber)
  }
`;

export const CURRENTUSER = gql`
  query currentUser {
    currentUser {
      ${userFields}
      supplierName
    }
  }
`;

export const userByCompanyId = gql`
  query userByCompanyId($_id: String!) {
    userByCompanyId(_id: $_id) {
      ${userFields}
    }
  }
`;

export const GET_COMPANY_NAME = gql`
  query GetCompanyName(
    $registrationNumber: String
    $firstCharacter: String
    $secondCharacter: String
    $citizenRegistrationInformation: String
  ) {
    fetchEbarimtData(
      registrationNumber: $registrationNumber
      firstCharacter: $firstCharacter
      secondCharacter: $secondCharacter
      citizenRegistrationInformation: $citizenRegistrationInformation
    )
  }
`;

const OPEN_TENDERS = gql`
  query openTenders {
    openTenders {
      _id
      subscriber {
        _id
        fullCompanyName
      }
      tenderName
      closeDate
      publishDate
      registerDate
      announceType
      common
      number
    }
  }
`;

export const CHECK_REQUEST_TO_CHANGE_EMAIL_TOKEN = gql`
  query checkRequestToChangeEmailToken {
    checkRequestToChangeEmailToken
  }
`;

export default { ebarimtData, CURRENTUSER, GET_COMPANY_NAME, OPEN_TENDERS };
