import { gql } from "@apollo/client";

export const CompanyLocationAddressFragment = gql`
  fragment CompanyLocationAddress on CompanyLocation {
    _id
    address {
      apartment
      city {
        _id
        name
      }
      district {
        _id
        name
      }
      khoroo {
        _id
        name
      }
    }
  }
`;

export const CompanyLocationDetailsFragment = gql`
  fragment CompanyLocationDetails on CompanyLocation {
    ...CompanyLocationAddress
    createdUser {
      _id
      email
    }
    createdAt
    updatedAt
    updatedUser {
      _id
      email
    }
    companies {
      _id
      fullCompanyName
    }
  }
`;

export default {
  CompanyLocationAddressFragment,
  CompanyLocationDetailsFragment,
};
