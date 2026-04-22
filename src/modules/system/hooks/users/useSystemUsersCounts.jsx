import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { useSearchParams } from "react-router-dom";

export default function useSystemUsersCounts() {
  const [searchParams] = useSearchParams();
  const firstName = searchParams.get("firstName");
  const responsibleCompanies = searchParams.getAll("responsibleCompanies");
  const position = searchParams.get("position");
  const phoneNumber = searchParams.get("phoneNumber");
  const email = searchParams.get("email");
  const role = searchParams.getAll("role");

  const { data = {}, loading } = useQuery(queries.SYSTEM_USERS_COUNTS, {
    variables: {
      firstName,
      responsibleCompanies,
      position,
      phoneNumber,
      email,
      role,
    },
  });

  const systemUsersCounts = data.systemUsersCounts || {};

  return {
    systemUsersCounts,
    loading,
  };
}
