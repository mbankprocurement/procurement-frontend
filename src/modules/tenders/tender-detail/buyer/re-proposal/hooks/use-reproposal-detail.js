import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch reproposal detail for a specific tender
 * @param {Object} queryOptions - Optional Apollo query options
 * @returns {Object} { reproposalData, loading, error }
 */
export const useReproposalDetail = (queryOptions = {}) => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.REPROPOSAL_DETAIL, {
    variables: { tenderId },
    skip: !tenderId,
    ...queryOptions,
  });

  return {
    reproposalData: data?.reproposalDetail,
    loading,
    error,
  };
};
