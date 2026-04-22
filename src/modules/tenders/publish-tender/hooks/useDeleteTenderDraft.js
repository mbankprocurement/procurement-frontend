import { useMutation, gql } from "@apollo/client";
import { toast } from "sonner";

import { queries } from "@modules/tenders/graphql";
import { GET_TOTAL_TENDER_DRAFTS } from "../graphql/queries";

const DELETE_TENDER_DRAFT = gql`
  mutation deleteTenderDraft($draftId: ID!) {
    deleteTenderDraft(draftId: $draftId) {
      _id
    }
  }
`;

/**
 * Hook to delete a tender draft
 * @returns {Object} - { deleteTenderDraft, loading, error }
 */
export const useDeleteTenderDraft = () => {
  const [deleteDraft, { loading, error }] = useMutation(DELETE_TENDER_DRAFT, {
    refetchQueries: [queries.GET_TENDER_DRAFTS, GET_TOTAL_TENDER_DRAFTS],

    onCompleted: () => {
      toast.success("Ноорог амжилттай устгагдлаа", {
        position: "bottom-center",
      });
    },
    onError: (err) => {
      console.error("Failed to delete draft:", err);
      toast.error("Ноорог устгахад алдаа гарлаа");
    },
  });

  return {
    deleteTenderDraftMutation: deleteDraft,
    loading,
    error,
  };
};
