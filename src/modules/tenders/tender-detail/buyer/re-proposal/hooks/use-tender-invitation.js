import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch tender invitation for a specific tender
 * @param {Object} queryOptions - Optional Apollo query options
 * @returns {Object} { tenderInvitation, loading, error }
 */
export const useTenderInvitation = (queryOptions = {}) => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.TENDER_INVITATION, {
    variables: { tenderId },
    skip: !tenderId,
    ...queryOptions,
  });

  return {
    tenderInvitation: data?.tenderInvitation,
    loading,
    error,
  };
};
