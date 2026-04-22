import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import { queries } from "../../graphql";

export const useSubscribersForSupplierTenders = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";

  const { data = {}, loading } = useQuery(
    queries.SUBSCRIBERS_FOR_SUPPLIER_TENDERS,
    {
      variables: {
        status,
      },
    },
  );

  return {
    subscribers: data?.subscribersForSupplierTenders,
    loading,
  };
};
