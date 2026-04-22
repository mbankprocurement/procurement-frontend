import { useMutation } from "@apollo/client";
import mutations from "../graphql/mutations";

export function useEmailChangeMutation() {
  const [mutation, { loading }] = useMutation(
    mutations.BUYER_CHANGE_COMPANY_EMAIL,
    {
      refetchQueries: ["checkEmailChange"],
    },
  );

  const mutate = ({ companyId, newEmail, onSuccess, onError }) => {
    mutation({
      variables: { newEmail, companyId },
      onCompleted() {
        if (onSuccess) onSuccess();
      },
      onError(error) {
        if (onError) onError(error);
      },
    });
  };

  return { mutate, loading };
}
