import { useQuery, gql } from "@apollo/client";
import {
  useQueryState,
  parseAsInteger,
  parseAsString,
  parseAsArrayOf,
  parseAsStringEnum,
} from "nuqs";
import { PROCUREMENT_METHOD_LABELS } from "../../shared/constants";
import { queries } from "../../graphql";

export const useTenderDrafts = () => {
  const [page] = useQueryState("page", parseAsInteger.withDefault(1));
  const [perPage] = useQueryState("perPage", parseAsInteger.withDefault(20));
  const [title] = useQueryState("title", parseAsString.withDefault(""));
  const [procurementMethod] = useQueryState(
    "procurementMethod",
    parseAsStringEnum(Object.keys(PROCUREMENT_METHOD_LABELS)),
  );
  const [sort] = useQueryState(
    "sort",
    parseAsArrayOf(parseAsStringEnum(Object.keys(PROCUREMENT_METHOD_LABELS))),
  );

  const sortObj = sort?.[0];
  const sortField = sortObj?.id ?? "createdAt";
  const sortDirection = sortObj
    ? sortObj?.desc
      ? "descend"
      : "ascend"
    : "descend";

  const { data, loading, error } = useQuery(queries.GET_TENDER_DRAFTS, {
    variables: {
      page,
      perPage,
      title,
      procurementMethod,
      sortField,
      sortDirection,
    },
  });

  return {
    data: data?.tenderDrafts,
    loading,
    error,
  };
};
