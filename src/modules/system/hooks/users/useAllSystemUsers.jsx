import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { useSearchParams } from "react-router-dom";

export const useAllSystemUsers = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "active";
  const firstName = searchParams.get("firstName");
  const responsibleCompanies = searchParams.getAll("responsibleCompanies");
  const position = searchParams.get("position");
  const phoneNumber = searchParams.get("phoneNumber");
  const email = searchParams.get("email");
  const role = searchParams.getAll("role");

  const page = parseInt(searchParams.get("page") || 1, 10);
  const perPage = parseInt(searchParams.get("perPage") || 20, 10);
  const sortField = searchParams.get("sortField") || "firstName";
  const sortDirection = searchParams.get("sortDirection") || "ascend";

  const { data = {}, loading } = useQuery(queries.ALL_SYSTEM_USERS, {
    variables: {
      status,
      firstName,
      responsibleCompanies,
      position,
      phoneNumber,
      email,
      role,
      page,
      perPage,
      sortField,
      sortDirection,
    },
  });

  const { pagination, results } = data.allSystemUsers || {};

  return {
    data: results,
    loading,
    pagination,
  };
};
