import { useQuery } from "@apollo/client";
import { ACTIVE_CATEGORIES } from "../../settings/graphql/queries";

export default function useActiveCategories() {
  return {
    ...useQuery(ACTIVE_CATEGORIES, {
      fetchPolicy: "network-only",
    }),
  };
}
