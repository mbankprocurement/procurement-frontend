import { gql, useQuery } from "@apollo/client";

const GET_ALL_SUPPLIER_TENDERS = gql`
  query GetAllSupplierTenders($status: String!, $page: Int, $perPage: Int) {
    myTenders(status: $status, page: $page, perPage: $perPage) {
      results {
        _id
        tenderName
        registerDate
        subscriber {
          _id
          fullCompanyName
          profilePicture
        }
        responseStatus
      }
    }
  }
`;

export const useAllSupplierTenders = (queryOptions) => {
  const { data, loading, error } = useQuery(
    GET_ALL_SUPPLIER_TENDERS,
    queryOptions,
  );

  return {
    data: data?.myTenders?.results,
    loading,
    error,
  };
};
