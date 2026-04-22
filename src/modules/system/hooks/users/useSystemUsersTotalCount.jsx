import { useQuery } from "@apollo/client";
import { queries } from "../graphql";

export const useSystemUsersTotalCount = () => {
  const { data = {}, loading } = useQuery(queries.SYSTEM_USERS_TOTAL_COUNT);

  return {
    systemUsersTotalCount: data.systemUsersTotalCount,
    loading,
  };
};
