import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";

export const useUserHistory = (userId) => {
  const { data = {}, loading } = useQuery(queries.SYSTEM_USER_HISTORY, {
    variables: {
      userId,
    },
  });

  return {
    systemUserHistory: data.systemUserHistory,
    loading,
  };
};
