import { useMutation, gql } from "@apollo/client";
import { toast } from "sonner";

import { queries } from "../graphql";

const DELETE_TENDER_TEMPLATE = gql`
  mutation deleteTenderTemplate($templateId: ID!) {
    deleteTenderTemplate(templateId: $templateId) {
      _id
    }
  }
`;

/**
 * Hook to delete a tender template
 * @returns {Object} - { deleteTemplate, loading, error }
 */
export const useDeleteTenderTemplate = () => {
  const [deleteTemplate, { loading, error }] = useMutation(
    DELETE_TENDER_TEMPLATE,
    {
      refetchQueries: [queries.GET_TENDER_TEMPLATES],

      onCompleted: () => {
        toast.success("Загвар амжилттай устгагдлаа", {
          position: "bottom-center",
        });
      },
      onError: (err) => {
        console.error("Failed to delete template:", err);
        toast.error("Загвар устгахад алдаа гарлаа");
      },
    },
  );

  return {
    deleteTemplate,
    loading,
    error,
  };
};
