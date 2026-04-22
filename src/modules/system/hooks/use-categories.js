import { useQuery, gql } from "@apollo/client";
import { queries } from "../graphql";

const ACTIVE_CATEGORIES = gql`
  query activeCategories {
    activeCategories {
      _id
      name
      code
      isActive
      children {
        _id
        name
        code
        isActive
      }
    }
  }
`;

export const useActiveCategories = (options) => {
  const { data, loading, error } = useQuery(ACTIVE_CATEGORIES, options);

  return {
    categories: data?.activeCategories || [],
    loading,
    error,
  };
};

export const useCategoriesCounts = () => {
  const { data, loading, error } = useQuery(queries.CATEGORIES_COUNT);

  return {
    data: data?.categoriesCount,
    loading,
    error,
  };
};
