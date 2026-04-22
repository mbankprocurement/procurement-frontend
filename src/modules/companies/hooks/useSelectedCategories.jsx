import { useQuery } from "@apollo/client";
import { SELECTED_CATEGORIES } from "../../settings/graphql/queries";

export default function useSelectedCategories(categoryIds = []) {
  const { data, loading } = useQuery(SELECTED_CATEGORIES, {
    variables: {
      selectedIds: categoryIds,
    },
  });
  return {
    categories: data?.selectedCategories || [],
    loading,
  };
}
