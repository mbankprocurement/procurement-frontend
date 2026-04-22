import { Skeleton } from "antd";
import { FilterDropdown } from "@common/components";
import { useAccessOfficersByTenderStatus } from "../../../hooks";
import { createSelectOptions } from "@common/utils";

export const AccessOfficersFilter = (props) => {
  const { accessOfficersByTenderStatus, loading } =
    useAccessOfficersByTenderStatus();

  const options = createSelectOptions(
    accessOfficersByTenderStatus,
    "accessOfficerName",
    "accessOfficerId",
  );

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
