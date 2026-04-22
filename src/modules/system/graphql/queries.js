import { gql } from "@apollo/client";
import fragments from "./fragments";

export const GET_BRANCH_COMPANIES = gql`
  query branchCompanies(
    $search: String
    $status: String
    $userIds: [String]
    $isActive: Boolean
    $sectorType: [String]
    $branchType: [String]
  ) {
    branchCompanies(
      search: $search
      status: $status
      userIds: $userIds
      isActive: $isActive
      sectorType: $sectorType
      branchType: $branchType
    ) {
      _id
      isActive
      ebarimtApiInformations {
        registrationNumber
        name
      }
      minifiedId
      createdDate
      modifiedDate
      branchCompanyOfficer
      fullCompanyName
      fullCompanyNameEn
      branchType
      sectorType
      profilePicture
    }
  }
`;

export const CURRENT_BRANCH_COMPANIES = gql`
  query currentBranchCompanies($status: String) {
    currentBranchCompanies(status: $status) {
      _id
      fullCompanyName
    }
  }
`;

const GET_BRANCH_COMPANIES_SELECT = gql`
  query branchCompaniesSelect($requireActive: Boolean) {
    branchCompaniesSelect(requireActive: $requireActive) {
      _id
      fullCompanyName
    }
  }
`;

export const BranchCompaniesWithTenderType = gql`
  query branchCompaniesWithTenderType(
    $type: String
    $status: String
    $scope: String!
  ) {
    branchCompaniesWithTenderType(type: $type, status: $status, scope: $scope) {
      _id
      fullCompanyName
    }
  }
`;

export const UsersWithTenderType = gql`
  query usersWithTenderType(
    $type: String
    $status: String
    $subIds: [String]
    $scope: String!
  ) {
    usersWithTenderType(
      type: $type
      status: $status
      subIds: $subIds
      scope: $scope
    ) {
      _id
      firstName
      lastName
    }
  }
`;

export const USERS = gql`
  query Users($search: String, $status: String, $role: [String]) {
    users(search: $search, status: $status, role: $role) {
      _id
      isActive
      phoneNumber
      firstName
      lastName
      position
      email
      role
      createdDate
      companyName
      modifiedDate
      createdUserName
      responsibleCompanyIds
      modifiedUser {
        firstName
        lastName
        email
      }

      createdUser {
        firstName
        lastName
      }
      responsibleCompanies {
        fullCompanyName
      }
      lastNameEn
      firstNameEn
      positionEn
      profilePicture
    }
  }
`;

export const USERS_BY_IDS = gql`
  query UsersByIds($_ids: [String]) {
    usersByIds(_ids: $_ids) {
      _id
      firstName
      lastName
      companyName
      responsibleCompanyIds
    }
  }
`;

const GET_TEMPLATES_CONFIG = gql`
  query config {
    config {
      tenderTemplates
      rfqTemplates
      messageTemplates
      userTemplates
    }
  }
`;

const GET_MAIN_ACTIVITY_CODES = gql`
  query getMainActivityCodes {
    getMainActivityCodes {
      _id
      name
      code
    }
  }
`;

const SEARCH_COMPANY_NAME = gql`
  query SearchCompanyName($companyName: String!) {
    searchCompanyName(companyName: $companyName)
  }
`;

const BRANCH_COMPANIES_COUNT = gql`
  query branchCompaniesCount {
    branchCompaniesCount
  }
`;

const USERS_COUNT = gql`
  query usersCount {
    usersCount
  }
`;

const MAIL_DELIVERIES = gql`
  query mailDeliveries(
    $page: Int
    $perPage: Int
    $search: String
    $old: Boolean
  ) {
    mailDeliveries(page: $page, perPage: $perPage, search: $search, old: $old) {
      _id
      createdDate
      from
      to
      subject
      html
      status
    }
  }
`;

const MAIL_DELIVERIES_TOTAL_COUNT = gql`
  query mailDeliveriesTotalCount($search: String, $old: Boolean) {
    mailDeliveriesTotalCount(search: $search, old: $old)
  }
`;

const config = gql`
  query config {
    config {
      prequalificationDow
      specificPrequalificationDow
    }
  }
`;

export const CATEGORIES = gql`
  query categories($search: String) {
    categories(search: $search) {
      _id
      name
      code
      isActive
      createdBy
      updatedBy
      createdDate
      updatedDate
      updatedUserEmail
      parentId
      parentName
      children {
        _id
        name
        code
        isActive
        createdBy
        updatedBy
        parentId
        updatedUserEmail
        updatedDate
      }
    }
  }
`;

export const ACTIVE_CATEGORIES = gql`
  query activeCategories {
    activeCategories {
      _id
      name
      code
      isActive
      children {
        _id
        name
        code
        isActive
      }
    }
  }
`;

export const GET_PARENT_CATEGORIES = gql`
  query getParentCategories($requireActive: Boolean) {
    getParentCategories(requireActive: $requireActive) {
      _id
      name
      code
    }
  }
`;

export const GET_SUB_CATEGORIES = gql`
  query getSubCategories($parentId: String!) {
    getSubCategories(parentId: $parentId) {
      _id
      name
      code
    }
  }
`;

export const SELECTED_CATEGORIES = gql`
  query selectedCategories($selectedIds: [JSON]) {
    selectedCategories(selectedIds: $selectedIds) {
      _id
      name
      code
      isActive
      children {
        _id
        name
        code
        isActive
      }
    }
  }
`;

export const CATEGORIES_WITH_PARENTS = gql`
  query categoriesWithParents($selectedCategories: [String]) {
    categoriesWithParents(selectedCategories: $selectedCategories)
  }
`;

export const CATEGORIES_COUNT = gql`
  query categoriesCount {
    categoriesCount
  }
`;

export const ADMIN_COMPANIES = gql`
  query responsibleCompanies {
    responsibleCompanies
  }
`;

const SYSTEM_USERS = gql`
  query systemUsers(
    $status: String!
    $firstName: String
    $responsibleCompanies: [String]
    $position: String
    $phoneNumber: String
    $email: String
    $role: [String]
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    systemUsers(
      status: $status
      firstName: $firstName
      responsibleCompanies: $responsibleCompanies
      position: $position
      phoneNumber: $phoneNumber
      email: $email
      role: $role
      page: $page
      perPage: $perPage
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

const SYSTEM_USERS_COUNTS = gql`
  query systemUsersCounts(
    $firstName: String
    $responsibleCompanies: [String]
    $position: String
    $phoneNumber: String
    $email: String
    $role: [String]
  ) {
    systemUsersCounts(
      firstName: $firstName
      responsibleCompanies: $responsibleCompanies
      position: $position
      phoneNumber: $phoneNumber
      email: $email
      role: $role
    )
  }
`;

const BRANCH_COMPANIES_COUNTS = gql`
  query branchCompaniesCounts(
    $fullCompanyName: String
    $minifiedId: String
    $registrationNumber: String
    $sectorType: [String]
    $branchType: [String]
  ) {
    branchCompaniesCounts(
      fullCompanyName: $fullCompanyName
      minifiedId: $minifiedId
      registrationNumber: $registrationNumber
      sectorType: $sectorType
      branchType: $branchType
    )
  }
`;

export const BRANCH_COMPANY_NAMES = gql`
  query branchCompanyNames {
    branchCompanyNames
  }
`;

const SYSTEM_COMPANIES = gql`
  query systemCompanies(
    $status: String!
    $fullCompanyName: String
    $minifiedId: String
    $registrationNumber: String
    $sectorType: [String]
    $branchType: [String]
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    systemCompanies(
      status: $status
      fullCompanyName: $fullCompanyName
      minifiedId: $minifiedId
      registrationNumber: $registrationNumber
      sectorType: $sectorType
      branchType: $branchType
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results {
        _id
        fullCompanyName
        fullCompanyNameEn
        minifiedId
        ebarimtApiInformations {
          registrationNumber
          name
        }
        sectorType
        branchType
        isActive
        profilePicture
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

const SYSTEM_USERS_TOTAL_COUNT = gql`
  query systemUsersTotalCount {
    systemUsersTotalCount
  }
`;

const BRANCH_COMPANIES_TOTAL_COUNT = gql`
  query branchCompaniesTotalCount {
    branchCompaniesTotalCount
  }
`;

const SYSTEM_USER_HISTORY = gql`
  query systemUserHistory($userId: String!) {
    systemUserHistory(userId: $userId)
  }
`;
const BRANCH_COMPANY_HISTORY = gql`
  query branchCompanyHistory($companyId: String!) {
    branchCompanyHistory(companyId: $companyId)
  }
`;

const ALL_SYSTEM_USERS = gql`
  query allSystemUsers(
    $status: String!
    $firstName: String
    $responsibleCompanies: [String]
    $position: String
    $phoneNumber: String
    $email: String
    $role: [String]
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    allSystemUsers(
      status: $status
      firstName: $firstName
      responsibleCompanies: $responsibleCompanies
      position: $position
      phoneNumber: $phoneNumber
      email: $email
      role: $role
      page: $page
      perPage: $perPage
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

const FETCH_COMPANY_NAME = gql`
  query fetchCompanyName($registrationNumber: String!) {
    fetchCompanyName(registrationNumber: $registrationNumber)
  }
`;

export const CATEGORIES_BY_IDS = gql`
  query categoriesByIds($ids: [String!]!) {
    categoriesByIds(ids: $ids) {
      _id
      name
      code
    }
  }
`;

const COMPANY_ADDRESSES = gql`
  ${fragments.CompanyLocationAddressFragment}
  query companyAddresses {
    companyLocations {
      results {
        ...CompanyLocationAddress
      }
    }
  }
`;

const COMPANY_LOCATIONS = gql`
  ${fragments.CompanyLocationDetailsFragment}
  ${fragments.CompanyLocationAddressFragment}

  query companyLocations(
    $companies: [String]
    $apartment: String
    $khoroo: String
    $district: String
    $city: String
    $page: Int
    $perPage: Int
    $sortField: String
    $sortDirection: String
  ) {
    companyLocations(
      companies: $companies
      apartment: $apartment
      khoroo: $khoroo
      district: $district
      city: $city
      page: $page
      perPage: $perPage
      sortField: $sortField
      sortDirection: $sortDirection
    ) {
      results {
        ...CompanyLocationDetails
      }
      pagination {
        total
      }
    }
  }
`;

const COMPANIES_WITH_LOCATIONS = gql`
  query companiesWithLocations {
    companiesWithLocations
  }
`;

const TOTAL_COMPANY_LOCATIONS = gql`
  query totalCompanyLocations {
    totalCompanyLocations
  }
`;

const CITIES = gql`
  query cities {
    cities {
      _id
      name
    }
  }
`;

const DISTRICTS = gql`
  query districts($cityId: String!) {
    districts(cityId: $cityId) {
      _id
      name
    }
  }
`;

const KHOROOS = gql`
  query khoroos($districtId: String!) {
    khoroos(districtId: $districtId) {
      _id
      name
    }
  }
`;

const UNITS = gql`
  query units($name: String, $symbol: String, $page: Int, $perPage: Int) {
    units(name: $name, symbol: $symbol, page: $page, perPage: $perPage) {
      results {
        _id
        name
        symbol
        createdUser {
          email
        }
        updatedUser {
          email
        }
        createdAt
        updatedAt
      }
      pagination {
        total
      }
    }
  }
`;

const TOTAL_UNITS = gql`
  query totalUnits {
    totalUnits
  }
`;

export default {
  config,
  GET_BRANCH_COMPANIES,
  GET_BRANCH_COMPANIES_SELECT,
  USERS,
  GET_TEMPLATES_CONFIG,
  GET_MAIN_ACTIVITY_CODES,
  SEARCH_COMPANY_NAME,
  BRANCH_COMPANIES_COUNT,
  USERS_COUNT,
  MAIL_DELIVERIES,
  MAIL_DELIVERIES_TOTAL_COUNT,
  CATEGORIES,
  CATEGORIES_COUNT,
  ADMIN_COMPANIES,
  USERS_BY_IDS,

  // new queries
  SYSTEM_USERS,
  SYSTEM_USERS_COUNTS,
  BRANCH_COMPANY_NAMES,
  SYSTEM_COMPANIES,
  BRANCH_COMPANIES_COUNTS,
  FETCH_COMPANY_NAME,
  SYSTEM_USERS_TOTAL_COUNT,
  BRANCH_COMPANIES_TOTAL_COUNT,
  SYSTEM_USER_HISTORY,
  BRANCH_COMPANY_HISTORY,
  ALL_SYSTEM_USERS,
  ACTIVE_CATEGORIES,

  // Locations
  COMPANY_LOCATIONS,
  COMPANIES_WITH_LOCATIONS,
  TOTAL_COMPANY_LOCATIONS,
  CITIES,
  DISTRICTS,
  KHOROOS,
  COMPANY_ADDRESSES,

  // UNITS
  UNITS,
  TOTAL_UNITS,
};
