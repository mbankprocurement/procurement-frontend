import { DatePicker, Table, Select } from "antd";
import { useQuery } from "@apollo/client";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import locale from "antd/es/date-picker/locale/mn_MN";
import "dayjs/locale/mn";
import { queries } from "../graphql";
import { Loading } from "../../common/components";
import { userColumns, generateColumns } from "../constants";
import {
  GET_BRANCH_COMPANIES,
  USERS_BY_IDS,
} from "../../system/graphql/queries";

const { RangePicker } = DatePicker;
const currentYear = dayjs().year();
const calendarStartDate = `${currentYear}-01-01`;
const calendarEndDate = `${currentYear}-12-31`;
const defaultDate = [dayjs(calendarStartDate), dayjs(calendarEndDate)];

export default function UserDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const startDate = searchParams.get("startDate") || calendarStartDate;
  const endDate = searchParams.get("endDate") || calendarEndDate;
  const sectorType = searchParams.get("sectorType") || "all";

  const userIds = searchParams.get("userIds");
  const companyIds = searchParams.get("companyIds");
  const parsedCompanyIds = companyIds?.split("&");
  const parsedUserIds = userIds?.split("&");

  const queryParams = {
    startDate,
    endDate,
    userIds: parsedUserIds,
    companyIds: parsedCompanyIds,
    sectorType,
  };

  for (const param in queryParams) {
    if (!queryParams[param] || queryParams[param].length === 0) {
      delete queryParams[param];
    }
  }

  const { data: currentUserTenders, loading: currentUserLoading } = useQuery(
    queries.CURRENT_USER_TENDER_RECORDS,
    {
      variables: queryParams,
    },
  );

  if (currentUserLoading) {
    return <Loading />;
  }
  const forSortData = currentUserTenders?.currentUserTenderRecords || [];
  const sortedData = sortByCompanyName(forSortData);
  const dataWithKeys = sortedData.map((item) => ({
    ...item,
    key: item._id + item.companyId,
  }));

  function sortByCompanyName(data) {
    return [...data].sort((a, b) => a.companyName.localeCompare(b.companyName));
  }

  const handleDate = (value) => {
    const format = "YYYY-MM-DD";
    const startDate = value[0].format(format);
    const endDate = value[1].format(format);
    setSearchParams({
      ...queryParams,
      startDate,
      endDate,
      mkey: 2,
    });
  };

  const handleSelect = (value) => {
    setSearchParams({
      ...queryParams,
      sectorType: value,
      mkey: 2,
    });
  };

  return (
    <div>
      <div className="flex gap-4">
        <RangePicker
          value={[dayjs(startDate), dayjs(endDate)]}
          defaultValue={defaultDate}
          locale={locale}
          cellRender={(current, info) => {
            if (info.type !== "date") return info.originNode;
            const style = {};
            if (current.date() === 1) {
              style.border = "1px solid #015eea";
              style.borderRadius = "50%";
            }
            if (current < calendarStartDate) {
              return null;
            }
            return (
              <div className="ant-picker-cell-inner" style={style}>
                {current.date()}
              </div>
            );
          }}
          disabledDate={(current) => current < calendarStartDate}
          showNow={true}
          onChange={handleDate}
        />
        <Select
          defaultValue={sectorType}
          placeholder="Сектор сонгох"
          className="max-w-[200px]"
          options={[
            { value: "all", label: "Бүгд" },
            { value: "1", label: "Telecom" },
            { value: "2", label: "Power & Energy" },
            { value: "3", label: "Property" },
            { value: "4", label: "FMCG" },
            { value: "5", label: "Service" },
            { value: "6", label: "Other" },
          ]}
          onChange={handleSelect}
        />
      </div>
      <div className="h-6" />
      <CustomTable
        data={dataWithKeys}
        startDate={startDate}
        endDate={endDate}
      />
    </div>
  );
}

const CustomTable = ({ data, startDate, endDate }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sectorType = searchParams.get("sectorType") || "all";
  const userIds = searchParams.get("userIds");
  const companyIds = searchParams.get("companyIds");
  const parsedCompanyIds = companyIds?.split("&");
  const parsedUserIds = userIds?.split("&");

  const { data: branchCompanies, loading } = useQuery(GET_BRANCH_COMPANIES, {
    variables: {
      userIds: parsedUserIds,
      status: "active",
    },
  });
  const { data: users, loading: usersLoading } = useQuery(USERS_BY_IDS, {
    variables: {
      _ids: parsedCompanyIds,
    },
  });

  if (loading || usersLoading) {
    return <Loading />;
  }

  let usersData = users.usersByIds;
  usersData = usersData?.map((item) => ({
    ...item,
    name: `${item.lastName.slice(0, 1)}. ${item.firstName}`,
  }));

  const createFilterMap = (data, idProperty, textProperty) => {
    const filteredData = data?.map(
      ({ [idProperty]: value, [textProperty]: text }) => ({
        value,
        text,
      }),
    );
    return filteredData;
  };

  const usersFilterIndex = "name";
  const companiesFilterIndex = "companyName";

  let usersFilterMap = createFilterMap(usersData, "_id", "name");
  let companiesFilterMap = createFilterMap(
    branchCompanies?.branchCompanies,
    "_id",
    "fullCompanyName",
  );
  companiesFilterMap = companiesFilterMap.sort((a, b) =>
    a.text.localeCompare(b.text),
  );

  usersFilterMap = usersFilterMap.sort((a, b) => {
    const firstNameOfA = a.text.slice(2).trim();
    const firstNameOfB = b.text.slice(2).trim();
    return firstNameOfA.localeCompare(firstNameOfB);
  });

  const filterConfigs = [
    {
      filters: usersFilterMap,
      filterIndex: usersFilterIndex,
      defaultFilteredValue: parsedUserIds,
    },
    {
      filters: companiesFilterMap,
      filterIndex: companiesFilterIndex,
      defaultFilteredValue: parsedCompanyIds,
    },
  ];

  const updatedColumns = generateColumns(userColumns, filterConfigs);

  const handleChange = (_, filters) => {
    const filtersKeys = Object.keys(filters);

    const queryParams = {};
    for (const key of filtersKeys) {
      const filter = filters[key];
      const filterValue = filter?.join("&");
      const filterKey = key === "name" ? "userIds" : "companyIds";
      queryParams[filterKey] = filterValue;
    }
    for (const param in queryParams) {
      if (!queryParams[param]) {
        delete queryParams[param];
      }
    }

    setSearchParams({
      ...queryParams,
      startDate,
      endDate,
      sectorType,
      mkey: 2,
    });
  };

  return (
    <Table
      columns={updatedColumns}
      dataSource={data}
      pagination={{
        position: ["bottomCenter"],
      }}
      onChange={handleChange}
    />
  );
};
