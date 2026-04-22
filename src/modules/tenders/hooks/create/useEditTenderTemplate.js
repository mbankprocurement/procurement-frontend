import { useMutation } from "@apollo/client";
import { mutations } from "../../graphql";

export const useEditTenderTemplate = () => {
  const [editTenderTemplate, { loading, error }] = useMutation(
    mutations.EDIT_TENDER_TEMPLATE,
    {
      update(cache, { data }) {
        const updatedTemplate = data?.editTenderTemplate;
        cache.modify({
          fields: {
            tenderTemplates(existingTemplates) {
              if (!existingTemplates) return existingTemplates;
              if (Array.isArray(existingTemplates)) {
                return existingTemplates.map((template) =>
                  template._id === updatedTemplate._id
                    ? updatedTemplate
                    : template,
                );
              }
              return {
                ...existingTemplates,
                results: existingTemplates.results?.map((template) =>
                  template._id === updatedTemplate._id
                    ? updatedTemplate
                    : template,
                ),
              };
            },
          },
        });
      },
    },
  );

  return { editTenderTemplate, loading, error };
};
