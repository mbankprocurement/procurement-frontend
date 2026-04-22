import { Skeleton } from "antd";
import { FilterDropdown } from "@common/components";
import { useSubscribersByTenderStatus } from "../../../hooks";

export const SubscribersFilter = (props) => {
  const { subscribersByTenderStatus = [], loading } =
    useSubscribersByTenderStatus();

  const options = [];

  subscribersByTenderStatus.forEach((subscriber) => {
    options.push({
      label: subscriber.subscriberName,
      value: subscriber.subscriberId,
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
