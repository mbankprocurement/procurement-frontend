import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { Skeleton } from "antd";
import { FilterDropdown } from "@common/components";

import { GET_SUBSCRIBERS_BY_TENDER_STATUS } from "../../../graphql";

export const SubscribersFilter = (props) => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";

  const { data, loading } = useQuery(GET_SUBSCRIBERS_BY_TENDER_STATUS, {
    variables: { status },
  });

  const options = [];

  data?.myTenderSubscribers?.forEach((subscriber) => {
    options.push({
      label: subscriber.fullCompanyName,
      value: subscriber._id,
      avatar: subscriber.profilePicture,
    });
  });

  const extendedProps = {
    ...props,
    filters: options,
  };

  return (
    <Skeleton className="h-[330px] w-[390px]" loading={loading} active>
      <FilterDropdown {...extendedProps} />
    </Skeleton>
  );
};
