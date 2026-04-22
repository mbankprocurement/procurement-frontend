import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch buyer tender data
 */
export const useBuyerTenderData = () => {
  const { id } = useParams();
  const { data, loading, error } = useQuery(queries.GET_TENDER, {
    variables: {
      id,
    },
  });

  return {
    tenderData: data?.tender,
    loading,
    error,
  };
};
