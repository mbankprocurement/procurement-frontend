import { useQuery } from "@apollo/client";
import { CATEGORIES_BY_IDS } from "../../../system/graphql/queries";
import { useAppContext } from "@/app/providers/AppProvider";

export const useTenderCategories = (categoryIds) => {
  const { currentUser } = useAppContext();

  const subCategoryIds = categoryIds?.map((category) => category[1]);

  const {
    data = {},
    loading,
    error,
  } = useQuery(CATEGORIES_BY_IDS, {
    variables: {
      ids: subCategoryIds,
    },
    skip: currentUser.isSupplier,
  });

  return {
    categories: data.categoriesByIds || [],
    loading,
    error,
  };
};
