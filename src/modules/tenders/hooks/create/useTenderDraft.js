import { useQuery } from "@apollo/client";
import { queries } from "@/modules/tenders/graphql";

/**
 * Hook to fetch a single tender draft by ID
 * @param {string} draftId - The draft ID to fetch
 * @returns {Object} - { tenderDraft, loading, error }
 */
export const useTenderDraft = (draftId) => {
  const { data, loading, error } = useQuery(queries.GET_TENDER_DRAFT, {
    variables: { draftId },
    skip: !draftId,
  });

  return {
    tenderDraft: data?.tenderDraft,
    loading,
    error,
  };
};
