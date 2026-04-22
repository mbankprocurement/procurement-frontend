import { useMutation } from "@apollo/client";
import { mutations, queries } from "../../graphql";

export const useCreateLocation = () => {
  const [mutation, { loading, error, data }] = useMutation(
    mutations.CREATE_COMPANY_LOCATION,
    {
      refetchQueries: [queries.COMPANY_LOCATIONS],
    },
  );

  return {
    createLocation: mutation,
    loading,
    error,
    data,
  };
};

export const useEditLocation = () => {
  const [mutation, { loading, error, data }] = useMutation(
    mutations.EDIT_COMPANY_LOCATION,
    {
      refetchQueries: [queries.COMPANY_LOCATIONS],
    },
  );

  return {
    editLocation: mutation,
    loading,
    error,
    data,
  };
};
