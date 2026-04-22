import { useLazyQuery } from "@apollo/client";
import { queries } from "../graphql";

export default function useTendersCount() {
  const [fetchTendersCount, { data }] = useLazyQuery(queries.countTenderByType);
  return { fetchTendersCount, data };
}
