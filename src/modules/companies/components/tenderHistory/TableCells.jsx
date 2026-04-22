import { useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";
import { Skeleton, Typography } from "antd";

import { queries } from "../../graphql";
import { FilterDropdown } from "../../../common/components";
import { readFileUrl } from "../../../common/utils";
import { TableFormatters } from "../../../common/components/EnhancedTable";

// Custom cell renderer for susbscriber companies name with avatar
export const SubscriberNameCell = ({ subscriberDetails }) => {
  const { fullCompanyName, profilePicture } = subscriberDetails;
  const profileUrl = readFileUrl(profilePicture) ?? "";
  return (
    <div className="flex gap-2">
      {TableFormatters.avatar(profileUrl, fullCompanyName)}
      <Typography.Text
        ellipsis={{
          tooltip: { fullCompanyName },
        }}
      >
        {fullCompanyName}
      </Typography.Text>
    </div>
  );
};

export const SubscribersFilter = (props) => {
  const { loading, data } = useQuery(queries.SUBSCRIBERS_BY_COMPANY_ID, {
    variables: {
      companyId: useParams().id,
    },
  });

  const filterOptionKeys = {
    valueKey: "_id",
    textKey: "companyName",
    imageKey: "profilePicture",
  };

  const filters = sortFilterOptions(
    mapToFilterOptions(filterOptionKeys, data?.subscribersByCompany),
  );

  const extendedProps = {
    ...props,
    filters,
  };

  return (
    <Skeleton loading={loading} active>
      <FilterDropdown {...extendedProps} />
    </Skeleton>
  );
};

const mapToFilterOptions = ({ valueKey, textKey, imageKey }, options = []) => {
  return options.map((item) => ({
    value: item[valueKey],
    text: item[textKey],
    image: item[imageKey],
  }));
};

const sortFilterOptions = (options = []) =>
  options.sort((a, b) => a.text.localeCompare(b.text));
