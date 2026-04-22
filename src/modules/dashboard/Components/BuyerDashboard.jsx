import { DatePicker, Select, Table } from "antd";
import { useQuery } from "@apollo/client";
import dayjs from "dayjs";
import locale from "antd/es/date-picker/locale/mn_MN";
import "dayjs/locale/mn";
import { useSearchParams } from "react-router-dom";
import { Loading } from "../../common/components";
import { queries } from "../graphql";
import { columns, generateColumns } from "../constants";
import { GET_BRANCH_COMPANIES } from "../../system/graphql/queries";

const { RangePicker } = DatePicker;
const currentYear = dayjs().year();
const calendarStartDate = `${currentYear}-01-01`;
const calendarEndDate = `${currentYear}-12-31`;
const defaultDate = [dayjs(calendarStartDate), dayjs(calendarEndDate)];

export default function BuyerDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const startDate = searchParams.get("startDate") || calendarStartDate;
  const endDate = searchParams.get("endDate") || calendarEndDate;
  const sectorType = searchParams.get("sectorType") || "all";
  const companyIds = searchParams.get("companyIds");
  const parsedCompanyIds = companyIds?.split("&");

  const queryParams = {
    startDate,
    endDate,
    companyIds: parsedCompanyIds,
    sectorType,
  };

  for (const param in queryParams) {
    if (!queryParams[param] || queryParams[param].length === 0) {
      delete queryParams[param];
    }
  }

  const { data, loading } = useQuery(queries.CURRENT_BUYER_TENDER_RECORDS, {
    variables: {
      startDate,
      endDate,
      companyIds: parsedCompanyIds,
      sectorType,
    },
  });

  const tableData = sortByFullCompanyName(
    data?.currentBuyerTenderRecords || [],
  );

  function sortByFullCompanyName(data) {
    return [...data].sort((a, b) =>
      a.fullCompanyName.localeCompare(b.fullCompanyName),
    );
  }

  const handleDate = (value) => {
    const format = "YYYY-MM-DD";
    const startDate = value[0].format(format);
    const endDate = value[1].format(format);
    setSearchParams({
      ...queryParams,
      startDate,
      endDate,
      mkey: 1,
    });
  };

  const handleSelect = (value) => {
    setSearchParams({
      ...queryParams,
      sectorType: value,
      mkey: 1,
    });
  };

  if (loading) {
    return <Loading />;
  }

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
            { value: "4", label: "FMCG" },
            { value: "6", label: "Other" },
            { value: "2", label: "Power & Energy" },
            { value: "3", label: "Property" },
            { value: "5", label: "Service" },
            { value: "1", label: "Telecom" },
          ]}
          onChange={handleSelect}
        />
      </div>
      <div className="h-6" />
      <CustomTable data={tableData} startDate={startDate} endDate={endDate} />
    </div>
  );
}

const CustomTable = ({ data, startDate, endDate }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const companyIds = searchParams.get("companyIds");
  const parsedCompanyIds = companyIds?.split("&");
  const sectorType = searchParams.get("sectorType") || "all";

  const { data: branchCompanies, loading } = useQuery(GET_BRANCH_COMPANIES, {
    variables: {
      status: "active",
    },
  });

  if (loading) {
    return <Loading />;
  }

  const createFilterMap = (data, idProperty, textProperty) => {
    const filteredData = data?.map(
      ({ [idProperty]: value, [textProperty]: text }) => ({
        value,
        text,
      }),
    );
    return filteredData;
  };

  const filterIndex = "fullCompanyName";
  const companiesFilters = createFilterMap(
    branchCompanies?.branchCompanies,
    "_id",
    filterIndex,
  );

  const filterConfigs = [
    {
      filters: companiesFilters,
      filterIndex,
      defaultFilteredValue: parsedCompanyIds,
    },
  ];

  const updatedColumns = generateColumns(columns, filterConfigs);

  function handleTableChange(_, filters) {
    const filtersKeys = Object.keys(filters);

    const queryParams = {};
    for (const key of filtersKeys) {
      const filter = filters[key];
      const filterValue = filter?.join("&");
      const filterKey = "companyIds";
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
      mkey: 1,
    });
  }

  return (
    <Table
      dataSource={data}
      columns={updatedColumns}
      rowKey={(record) => record._id}
      onChange={handleTableChange}
      pagination={{
        position: ["bottomCenter"],
      }}
    />
  );
};
