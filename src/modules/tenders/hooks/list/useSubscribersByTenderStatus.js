import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";

import { queries } from "../../graphql";

export const useSubscribersByTenderStatus = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";
  const scope = searchParams.get("scope") || "personal";
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  const { data = {}, loading } = useQuery(
    queries.SUBSCRIBERS_BY_TENDER_STATUS,
    {
      variables: {
        status,
        scope,
        startDate,
        endDate,
      },
    },
  );

  return {
    subscribersByTenderStatus: data?.subscribersByTenderStatus,
    loading,
  };
};
