import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useLocations = (queryOptions) => {
  const { data, loading, error } = useQuery(
    queries.COMPANY_LOCATIONS,
    queryOptions,
  );

  return {
    locationsData: data?.companyLocations,
    loading,
    error,
  };
};

export const useLocationAddresses = (queryOptions) => {
  const { data, loading, error } = useQuery(
    queries.COMPANY_ADDRESSES,
    queryOptions,
  );

  return {
    addressData: data?.companyLocations,
    loading,
    error,
  };
};

export const useCompaniesWithLocations = () => {
  const { data, loading, error } = useQuery(queries.COMPANIES_WITH_LOCATIONS);

  return {
    data,
    loading,
    error,
  };
};

export const useTotalLocations = () => {
  const { data, loading, error } = useQuery(queries.TOTAL_COMPANY_LOCATIONS);

  return {
    data: data?.totalCompanyLocations,
    loading,
    error,
  };
};

export const useCities = (queryOptions) => {
  const { data, loading, error } = useQuery(queries.CITIES, queryOptions);

  return {
    data: data?.cities,
    loading,
    error,
  };
};

export const useDistricts = (queryOptions) => {
  const { data, loading, error } = useQuery(queries.DISTRICTS, queryOptions);

  return {
    data: data?.districts,
    loading,
    error,
  };
};

export const useKhoroos = (queryOptions) => {
  const { data, loading, error } = useQuery(queries.KHOROOS, queryOptions);

  return {
    data: data?.khoroos,
    loading,
    error,
  };
};
