import { useQuery, gql } from "@apollo/client";
import { useAppContext } from "@/app/providers/AppProvider";

const QUERY = gql`
  query categoriesByIds($ids: [String!]!) {
    categoriesByIds(ids: $ids) {
      _id
      name
      code
    }
  }
`;

export const useTenderCategories = (categoryIds) => {
  const { currentUser } = useAppContext();

  const subCategoryIds = categoryIds?.map((category) => category[1]);

  const { data, loading, error } = useQuery(QUERY, {
    variables: {
      ids: subCategoryIds,
    },
    skip: currentUser.isSupplier,
  });

  return {
    categories: data?.categoriesByIds || [],
    loading,
    error,
  };
};
