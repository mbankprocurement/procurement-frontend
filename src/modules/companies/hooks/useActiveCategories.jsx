import { useQuery } from "@apollo/client";
import { ACTIVE_CATEGORIES } from "../../system/graphql/queries";

export default function useActiveCategories() {
  const { data, loading } = useQuery(ACTIVE_CATEGORIES);

  return {
    categories: data?.activeCategories || [],
    loading,
  };
}
