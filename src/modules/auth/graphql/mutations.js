import { gql } from "@apollo/client";

const register = gql`
  mutation register(
    $email: String!
    $registrationNumber: String!
    $isUser: Boolean!
    $isVatPayer: Boolean!
    $name: String!
  ) {
    register(
      email: $email
      registrationNumber: $registrationNumber
      isUser: $isUser
      isVatPayer: $isVatPayer
      name: $name
    )
  }
`;

export const LOGIN = gql`
  mutation login($input: UserLoginInput) {
    login(input: $input) {
      user {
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
      }
      status
    }
  }
`;

const CONFIRM_REGISTRATION = gql`
  mutation RegistrationConfirm(
    $password: String!
    $confirmationPassword: String!
    $token: String!
  ) {
    registrationConfirm(
      password: $password
      confirmationPassword: $confirmationPassword
      token: $token
    ) {
      _id
    }
  }
`;

export const updateRegisteredEmail = gql`
  mutation updateRegisteredEmail($email: String!) {
    updateRegisteredEmail(email: $email) {
      _id
    }
  }
`;

const RESET_PASSWORD_LINK = gql`
  mutation ResetPasswordLink(
    $email: String!
    $username: String!
    $isUser: Boolean!
  ) {
    resetPasswordLink(email: $email, username: $username, isUser: $isUser)
  }
`;

const RESET_PASSWORD = gql`
  mutation ResetPassword(
    $password: String!
    $confirmationPassword: String!
    $token: String!
  ) {
    resetPassword(
      password: $password
      confirmationPassword: $confirmationPassword
      token: $token
    ) {
      _id
    }
  }
`;
const PRE_CONFIRM_SUPPLIER_CHANGE_EMAIL = gql`
  mutation preConfirmSupplierChangeEmail($token: String!) {
    preConfirmSupplierChangeEmail(token: $token) {
      _id
    }
  }
`;

export const SUPPLIER_UPDATE_PRIMARY_EMAIL = gql`
  mutation supplierUpdatePrimaryEmail($email: String!) {
    supplierUpdatePrimaryEmail(email: $email) {
      _id
    }
  }
`;

export const CONFIRM_SUPPLIER_CHANGE_EMAIL = gql`
  mutation confirmSupplierChangeEmail($token: String!) {
    confirmSupplierChangeEmail(token: $token) {
      _id
    }
  }
`;

export const USER_REQUEST_TO_CHANGE_EMAIL = gql`
  mutation userRequestToChangeEmail($email: String!) {
    userRequestToChangeEmail(email: $email) {
      _id
    }
  }
`;

export default {
  register,
  LOGIN,
  CONFIRM_REGISTRATION,
  updateRegisteredEmail,
  RESET_PASSWORD_LINK,
  RESET_PASSWORD,
  PRE_CONFIRM_SUPPLIER_CHANGE_EMAIL,
  SUPPLIER_UPDATE_PRIMARY_EMAIL,
  CONFIRM_SUPPLIER_CHANGE_EMAIL,
  USER_REQUEST_TO_CHANGE_EMAIL,
};
