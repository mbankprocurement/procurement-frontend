import { useMutation, useQuery } from "@apollo/client";
import { mutations, queries } from "../graphql";

export const useCreateUnit = (queryOptions) => {
  const [mutation, { loading }] = useMutation(mutations.CREATE_UNIT, {
    refetchQueries: [queries.UNITS, queries.TOTAL_UNITS],
    ...queryOptions,
  });

  return {
    createUnit: mutation,
    loading,
  };
};

export const useEditUnit = (queryOptions) => {
  const [mutation, { loading }] = useMutation(mutations.EDIT_UNIT, {
    refetchQueries: [queries.UNITS],
    ...queryOptions,
  });

  return {
    editUnit: mutation,
    loading,
  };
};

export const useUnits = (queryOptions) => {
  const { data, loading, error } = useQuery(queries.UNITS, queryOptions);

  return {
    units: data?.units,
    loading,
    error,
  };
};

export const useTotalUnits = () => {
  const { data, loading, error } = useQuery(queries.TOTAL_UNITS);

  return {
    data: data?.totalUnits,
    loading,
    error,
  };
};
