import { useQuery } from "@apollo/client";
import queries from "../graphql/queries";

export const useTenderTemplate = (templateId) => {
  const { data, loading, error } = useQuery(queries.GET_TENDER_TEMPLATE, {
    variables: { templateId },
    skip: !templateId,
  });

  return { tenderTemplate: data?.tenderTemplate, loading, error };
};
