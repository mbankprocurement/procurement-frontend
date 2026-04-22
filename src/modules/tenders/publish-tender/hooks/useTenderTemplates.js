import { useQuery } from "@apollo/client";
import { queries } from "../graphql";
import { useQueryState, parseAsInteger, parseAsString } from "nuqs";
import { parseAsStringEnum } from "nuqs";
import { TEMPLATE_TYPE_LABELS } from "../../shared/constants";

export const useTenderTemplates = () => {
  const [page] = useQueryState("page", parseAsInteger.withDefault(1));
  const [perPage] = useQueryState("perPage", parseAsInteger.withDefault(20));
  const [templateName] = useQueryState(
    "templateName",
    parseAsString.withDefault(""),
  );
  const [templateType] = useQueryState(
    "templateType",
    parseAsStringEnum(Object.keys(TEMPLATE_TYPE_LABELS)),
  );
  const [category] = useQueryState("category");
  const [sort] = useQueryState("sort");

  const sortObj = sort?.[0];
  const sortField = sortObj?.id ?? "createdAt";
  const sortDirection = sortObj
    ? sortObj?.desc
      ? "descend"
      : "ascend"
    : "descend";

  const { data, loading, error } = useQuery(queries.GET_TENDER_TEMPLATES, {
    fetchPolicy: "cache-and-network",
    variables: {
      page,
      perPage,
      templateName,
      templateType,
      category,
      sortField,
      sortDirection,
    },
  });

  return {
    data: data?.tenderTemplates,
    loading,
    error,
  };
};
