import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { queries } from "../graphql";
import MailDeliveries from "../components/MailDeliveries";

export function Component(props) {
  const [searchParams] = useSearchParams();

  const { data } = useQuery(queries.MAIL_DELIVERIES, {
    variables: {
      page: parseInt(searchParams.get("page")) || 1,
      perPage: parseInt(searchParams.get("perPage")) || 10,
      search: searchParams.get("search") || "",
    },
  });

  const { data: totalCount } = useQuery(queries.MAIL_DELIVERIES_TOTAL_COUNT);

  const updatedProps = {
    ...props,
    data: data?.mailDeliveries || [],
    count: totalCount?.mailDeliveriesTotalCount || 0,
  };

  return <MailDeliveries {...updatedProps} />;
}
