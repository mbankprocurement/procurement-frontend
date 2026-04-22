import { useLazyQuery } from "@apollo/client";
import { queries } from "../graphql";

export default function useSearchCompany() {
  const [debouncedSearch] = useLazyQuery(queries.SEARCH_COMPANY_NAME);
  return debouncedSearch;
}
