import { useQuery } from "@apollo/client";
import { queries } from "../graphql";

export function useCheckCompanyEmail(companyId) {
  const { data = {}, loading } = useQuery(queries.CHECK_EMAIL_CHANGE, {
    variables: {
      companyId,
    },
  });

  return {
    updatedEmail: data.checkEmailChange,
    loading,
  };
}
