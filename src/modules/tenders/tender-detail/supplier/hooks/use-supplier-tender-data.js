import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { queries } from "../graphql";

/**
 * Hook to fetch supplier tender data and tender response
 */
export const useSupplierTenderData = () => {
  const { id } = useParams();

  const {
    data: tenderDetailData,
    loading: tenderDetailLoading,
    error: tenderDetailError,
  } = useQuery(queries.GET_TENDER, {
    variables: { id },
  });

  const { data: tenderResponseData, loading: tenderResponseLoading } = useQuery(
    queries.GET_MY_TENDER_RESPONSE,
    {
      variables: { tenderId: id },
    },
  );

  return {
    tenderData: tenderDetailData?.tender,
    tenderResponse: tenderResponseData?.myTenderResponse,
    loading: tenderDetailLoading || tenderResponseLoading,
    error: tenderDetailError,
  };
};
