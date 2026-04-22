import { useSearchParams, useNavigate, useParams } from "react-router-dom";
import { Tooltip } from "antd";
import { useQuery } from "@apollo/client";

import { Highlighter, Paginator } from "../../../common/components";
import {
  useTableColumns,
  EnhancedTable,
  TableFormatters,
  useTableSearch,
} from "../../../common/components/EnhancedTable";
import { SubscribersFilter, SubscriberNameCell } from "./TableCells";

import { queries } from "../../graphql";

import { generateVariables } from "../../utils";

import { dateFormat } from "../../../common/consts";
import TenderStatusTag from "@/modules/tenders/shared/components/TenderStatusTag";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";
import {
  RESPONSE_STATE_CONFIGS,
  TENDER_STATUS_CONFIGS,
  TENDER_STATUS,
} from "@/modules/tenders/shared/constants";

const HistoryTable = () => {
  const [searchParams] = useSearchParams();
  const queryVariables = generateVariables(searchParams);

  const { data, loading } = useQuery(queries.COMPANY_TENDER_HISTORY_BY_ID, {
    variables: {
      companyId: useParams().id,
      ...queryVariables,
    },
  });

  const navigate = useNavigate();

  const responseStatesFilters = Object.values(RESPONSE_STATE_CONFIGS).map(
    (value) => ({
      text: value.label,
      value: value.value,
    }),
  );

  let tenderStatsFilters = Object.values(TENDER_STATUS_CONFIGS).map(
    (value) => ({
      text: value.label,
      value: value.value,
    }),
  );

  tenderStatsFilters = tenderStatsFilters.filter(({ value }) => {
    return ![TENDER_STATUS.CREATE, TENDER_STATUS.EMPTY_PROPOSAL].includes(
      value,
    );
  });

  const columns = useTableColumns(
    [
      {
        title: "Захиалагч",
        dataIndex: "subscriberDetails.fullCompanyName",
        fixed: "left",
        ellipsis: {
          showTitle: false,
        },
        width: 250,
        render: (_, { subscriberDetails }) => (
          <SubscriberNameCell subscriberDetails={subscriberDetails} />
        ),
        defaultFilteredValue: searchParams.getAll("subscriberIds"),
        filterDropdown: (props) => <SubscribersFilter {...props} />,
        key: "subscriberIds",
        sorter: true,
      },
      {
        title: "Зарын төлөв",
        render: ({ tenderStatus }) => (
          <div className="max-w-fit">
            <TenderStatusTag status={tenderStatus} />
          </div>
        ),
        width: 250,
        filters: tenderStatsFilters,
        defaultFilteredValue: searchParams.getAll("tenderStats"),
        key: "tenderStats",
        sorter: false,
      },
      {
        title: "Зарын дугаар",
        dataIndex: "number",
        width: 160,
        sorter: true,
        render: (number) => (
          <Highlighter textToHighlight={number} searchWordsKey="number" />
        ),
        ...useTableSearch({
          searchKey: "number",
          placeholder: "Зарын дугаараар хайх",
        }),
      },
      {
        title: "Худалдан авалтын нэр",
        dataIndex: "tenderName",
        ellipsis: true,
        width: 500,
        render: (tenderName) => (
          <Tooltip
            className="overflow-hidden text-ellipsis"
            title={tenderName}
            arrow
            placement="topLeft"
          >
            <div>
              <Highlighter
                textToHighlight={tenderName}
                searchWordsKey="tenderName"
              />
            </div>
          </Tooltip>
        ),

        ...useTableSearch({
          searchKey: "tenderName",
          placeholder: "Худалдан авалтын нэрээр хайх",
        }),
      },
      {
        title: "Төлөв",
        render: ({ state }) => (
          <div className="max-w-fit">
            <ResponseTag status={state} />
          </div>
        ),
        width: 170,
        key: "state",
        filters: responseStatesFilters,
        defaultFilteredValue: searchParams.getAll("state"),
        sorter: false,
      },
      {
        title: "Эхлэх огноо",
        render: (publishDate) => TableFormatters.date(publishDate, dateFormat),
        width: 140,
        dataIndex: "publishDate",
        sorter: true,
      },
      {
        title: "Хаах огноо",
        render: (closeDate) => TableFormatters.date(closeDate, dateFormat),
        width: 140,
        dataIndex: "closeDate",
        sorter: true,
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const handleRowClick = ({ _id }) => {
    navigate(`/tenders/${_id}`);
  };

  return (
    <EnhancedTable
      data={data?.tenderHistoryById?.results}
      columns={columns}
      loading={loading}
      rowKey="_id"
      renderPagination={(total) => <Paginator total={total} />}
      totalItems={data?.tenderHistoryById?.pagination?.total || 0}
      onRowClick={handleRowClick}
      scroll={{ x: 1400 }}
    />
  );
};

export default HistoryTable;
