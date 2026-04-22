import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { Loading } from "../../common/components";
import generateVariables from "../components/list/generateVariables";
import { queries } from "../graphql";

const useGenerator = (Component, _, generateExtraVariables) => {
  let [searchParams] = useSearchParams();

  const typeOfCompany = searchParams.get("typeOfCompany");
  const parsedTypeOfCompany = typeOfCompany?.split("&");

  let queryParams = {
    search: searchParams.get("search"),
    filter: searchParams.get("filter") || "confirmed",
    page: parseInt(searchParams.get("page")) || 1,
    perPage: parseInt(searchParams.get("perPage")) || 10,
    typeOfCompany: parsedTypeOfCompany,
    categoryCode: searchParams.get("categoryCode"),
  };

  const options = ({ queryParams }) => {
    let variables = generateVariables(queryParams);

    if (generateExtraVariables) {
      variables = {
        ...variables,
        ...generateExtraVariables(queryParams),
      };
    }

    return {
      variables,
    };
  };

  const { data, loading, error } = useQuery(
    queries.companies,
    options({ queryParams }),
  );

  const {
    data: companiesCounts,
    loading: countQueryLoading,
    error: countQueryError,
  } = useQuery(queries.companiesCounts, options({ queryParams }));

  if (error || countQueryError) {
    return null;
  }

  if (loading || countQueryLoading) {
    return <Loading />;
  }

  const updatedProps = {
    data: data.companies,
    loading: false,
    ...companiesCounts?.companiesCounts,
  };

  return <Component {...updatedProps} />;
};

export default useGenerator;
