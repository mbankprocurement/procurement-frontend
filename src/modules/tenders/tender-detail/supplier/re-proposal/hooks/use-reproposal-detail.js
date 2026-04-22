import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import operations from "../graphql";

/**
 * Hook to fetch reproposal detail for a tender (supplier view)
 */
export const useReproposalDetail = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(operations.REPROPOSAL_DETAIL, {
    variables: { tenderId },
    skip: !tenderId,
  });

  return {
    reproposalData: data?.reproposalDetail,
    loading,
    error,
  };
};
