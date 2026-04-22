import { gql } from "@apollo/client";

const CREATE_BRANCH = gql`
  mutation createBranchCompany(
    $registrationNumber: String!
    $isActive: Boolean!
    $minifiedId: String!
    $fullCompanyName: String
    $branchType: String
    $sectorType: String
  ) {
    createBranchCompany(
      registrationNumber: $registrationNumber
      isActive: $isActive
      minifiedId: $minifiedId
      fullCompanyName: $fullCompanyName
      branchType: $branchType
      sectorType: $sectorType
    ) {
      _id
    }
  }
`;

const ADD_ACTIVITY_CODE = gql`
  mutation addActivityCode($activityCodes: JSON!) {
    addActivityCode(activityCodes: $activityCodes) {
      _id
    }
  }
`;

const USER_ADD = gql`
  mutation UserAdd(
    $email: String
    $firstName: String
    $lastName: String
    $isActive: Boolean
    $phoneNumber: String
    $position: String
    $responsibleCompanyIds: [String!]!
    $role: String!
  ) {
    userAdd(
      email: $email
      firstName: $firstName
      lastName: $lastName
      isActive: $isActive
      phoneNumber: $phoneNumber
      position: $position
      responsibleCompanyIds: $responsibleCompanyIds
      role: $role
    ) {
      _id
    }
  }
`;

const ADD_OR_EDIT_USER = gql`
  mutation addOrEditUser($input: addOrEditUserInput) {
    addOrEditUser(input: $input) {
      _id
    }
  }
`;

const ADD_OR_EDIT_BRANCH_COMPANY = gql`
  mutation addOrEditBranchCompany($input: addOrEditBranchCompanyInput) {
    addOrEditBranchCompany(input: $input) {
      _id
    }
  }
`;

const CONFIGS_SAVE_TEMPLATE = gql`
  mutation configsSaveTemplate(
    $name: String!
    $kind: String!
    $subject: JSON!
    $content: JSON!
  ) {
    configsSaveTemplate(
      name: $name
      kind: $kind
      subject: $subject
      content: $content
    ) {
      _id
    }
  }
`;

const EDIT_BRANCH = gql`
  mutation editBranchCompany(
    $isActive: Boolean
    $branchCompanyId: String!
    $minifiedId: String!
    $fullCompanyName: String
    $branchType: String
    $sectorType: String
  ) {
    editBranchCompany(
      isActive: $isActive
      branchCompanyId: $branchCompanyId
      minifiedId: $minifiedId
      fullCompanyName: $fullCompanyName
      branchType: $branchType
      sectorType: $sectorType
    ) {
      _id
    }
  }
`;

const USER_EDIT = gql`
  mutation userEdit(
    $email: String!
    $firstName: String!
    $isActive: Boolean!
    $lastName: String!
    $phoneNumber: String!
    $position: String!
    $responsibleCompanyIds: [String!]!
    $role: String!
    $userId: String!
    $hasRequestedPasswordReset: Boolean
  ) {
    userEdit(
      email: $email
      firstName: $firstName
      isActive: $isActive
      lastName: $lastName
      phoneNumber: $phoneNumber
      position: $position
      responsibleCompanyIds: $responsibleCompanyIds
      role: $role
      userId: $userId
      hasRequestedPasswordReset: $hasRequestedPasswordReset
    ) {
      _id
    }
  }
`;
const configsSavePrequalificationDow = gql`
  mutation configsSavePrequalificationDow(
    $doc: ConfigPrequalificationDowInput!
  ) {
    configsSavePrequalificationDow(doc: $doc) {
      _id
      prequalificationDow
      specificPrequalificationDow
    }
  }
`;

const ADD_CATEGORIES = gql`
  mutation addCategory($name: String!, $isActive: Boolean!, $parentId: String) {
    addCategory(name: $name, isActive: $isActive, parentId: $parentId) {
      name
      _id
      isActive
      createdBy
      updatedBy
      createdDate
      updatedDate
      code
    }
  }
`;

const EDIT_CATEGORY = gql`
  mutation editCategory(
    $name: String!
    $isActive: Boolean!
    $categoryId: String!
    $parentId: String
  ) {
    editCategory(
      name: $name
      isActive: $isActive
      categoryId: $categoryId
      parentId: $parentId
    ) {
      name
      _id
      isActive
      createdBy
      updatedBy
      createdDate
      updatedDate
      code
    }
  }
`;

// new mutations
const CREATE_SYSTEM_USER = gql`
  mutation createSystemUser($input: createSystemUserInput) {
    createSystemUser(input: $input) {
      _id
    }
  }
`;

const EDIT_SYSTEM_USER = gql`
  mutation editSystemUser($input: editSystemUserInput) {
    editSystemUser(input: $input) {
      _id
    }
  }
`;

const CREATE_BRANCH_COMPANY = gql`
  mutation createBranchCompany($input: createBranchCompanyInput) {
    createBranchCompany(input: $input) {
      _id
    }
  }
`;

const EDIT_BRANCH_COMPANY = gql`
  mutation editBranchCompany($input: editBranchCompanyInput) {
    editBranchCompany(input: $input) {
      _id
    }
  }
`;

const CREATE_COMPANY_LOCATION = gql`
  mutation createCompanyLocation($input: CompanyLocationInput!) {
    createCompanyLocation(input: $input)
  }
`;

const EDIT_COMPANY_LOCATION = gql`
  mutation editCompanyLocation($locationId: ID, $input: CompanyLocationInput) {
    editCompanyLocation(locationId: $locationId, input: $input)
  }
`;

const CREATE_UNIT = gql`
  mutation createUnit($input: UnitInput!) {
    createUnit(input: $input) {
      _id
    }
  }
`;

const EDIT_UNIT = gql`
  mutation editUnit($unitId: ID!, $input: UnitInput!) {
    editUnit(unitId: $unitId, input: $input)
  }
`;

// eslint-disable-next-line
export default {
  CREATE_BRANCH,
  USER_ADD,
  ADD_ACTIVITY_CODE,
  CONFIGS_SAVE_TEMPLATE,
  EDIT_BRANCH,
  USER_EDIT,
  configsSavePrequalificationDow,
  ADD_CATEGORIES,
  EDIT_CATEGORY,
  ADD_OR_EDIT_USER,
  ADD_OR_EDIT_BRANCH_COMPANY,
  CREATE_SYSTEM_USER,
  EDIT_SYSTEM_USER,
  CREATE_BRANCH_COMPANY,
  EDIT_BRANCH_COMPANY,
  CREATE_COMPANY_LOCATION,
  EDIT_COMPANY_LOCATION,

  CREATE_UNIT,
  EDIT_UNIT,
};
