import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo, memo } from "react";
import { Tooltip } from "antd";

import { useTenderStatus } from "../common/useTenderUtils";
import {
  getFilterSearchProps,
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";

import { readFileUrl } from "../../../common/utils";
import { CompanyPlaceholderEmpty } from "../../../../assets/avatars/logos";
import { SubscribersForSupplier } from "../../components/TendersTableCells";
import { Highlighter } from "../../../common/components";
import TenderStatusTag from "../../shared/components/TenderStatusTag";
import ResponseTag from "../../shared/components/ResponseTag";
import {
  RESPONSE_STATE_CONFIGS,
  RESPONSE_STATES,
  TENDER_STATUS,
} from "../../shared/constants";

const responseFilters = Object.values(RESPONSE_STATE_CONFIGS).map((config) => ({
  text: config.label,
  value: config.value,
}));

const SUPPLIER_TENDER_STATS = {
  PARTICIPATED: "participated",
  AWARDED: "awarded",
};

// Helper function to format remaining time
const formatRemainingTime = (diffMs) => {
  // Handle past dates
  if (diffMs <= 0) {
    return <span>-</span>;
  }

  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  // Less than 1 day (24 hours) - show hours and minutes
  if (diffDays < 1) {
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours <= 0) {
      return <span>{minutes} минут</span>;
    }

    return <span>{hours} цаг</span>;
  }

  // More than 30 days
  if (diffDays > 30) {
    const months = Math.floor(diffDays / 30);
    const days = Math.floor(diffDays % 30);

    if (days === 0) {
      return <span>{months} сар</span>;
    }

    return (
      <span>
        {months} сар {days} өдөр
      </span>
    );
  }

  // 1-30 days
  return <span>{Math.floor(diffDays)} өдөр</span>;
};

const TENDER_STATUS_FILTERS = [
  { text: "Идэвхтэй", value: "open" },
  { text: "Бүртгэл хаасан", value: "registerClosed" },
  { text: "Үнэлгээ хийж байгаа", value: "closed" },
];

// Memoized components
const TenderStatusColumn = memo(({ status }) => {
  return <TenderStatusTag status={status} />;
});
TenderStatusColumn.displayName = "TenderStatusColumn";

const TenderResponseColumn = memo(({ tenderResponseStatus }) => {
  return <ResponseTag status={tenderResponseStatus} />;
});

TenderResponseColumn.displayName = "TenderResponseColumn";

const SubscriberCell = memo(({ subscriberDetails }) => {
  const { fullCompanyName, profilePicture } = subscriberDetails;
  const profileUrl = profilePicture ? readFileUrl(profilePicture) : null;

  return (
    <div className="flex gap-2">
      {TableFormatters.avatar(
        profileUrl,
        fullCompanyName,
        <CompanyPlaceholderEmpty />,
      )}
      {fullCompanyName}
    </div>
  );
});
SubscriberCell.displayName = "SubscriberCell";

export const useTendersColumns = () => {
  const [searchParams] = useSearchParams();
  const status = useTenderStatus() || "open";

  const createColumnDefinitions = useCallback((searchParams) => {
    return {
      subscriber: {
        title: "Захиалагч",
        key: "subscriber",
        dataIndex: "subscriberDetails.fullCompanyName",
        width: 290,
        fixed: "left",
        ellipsis: true,
        render: (_, { subscriberDetails }) => (
          <SubscriberCell subscriberDetails={subscriberDetails} />
        ),
        filterDropdown: (props) => <SubscribersForSupplier {...props} />,
        filteredValue: searchParams.getAll("subscriber") || null,
      },

      number: {
        title: "Зарын дугаар",
        width: 150,
        key: "number",
        render: ({ number }) => (
          <Highlighter textToHighlight={number} searchWordsKey="number" />
        ),
        ...getFilterSearchProps({ searchKey: "number" }, searchParams),
        filteredValue: null,
      },

      name: {
        title: "Худалдан авалтын нэр",
        render: ({ tenderName }) => (
          <Tooltip title={tenderName}>
            <span>
              <Highlighter
                textToHighlight={tenderName}
                searchWordsKey="tenderName"
              />
            </span>
          </Tooltip>
        ),
        ellipsis: { showTitle: true },
        width: 560,
        key: "tenderName",
        ...getFilterSearchProps({ searchKey: "tenderName" }, searchParams),
        filteredValue: null,
      },

      tenderStatus: {
        title: "Зарын төлөв",
        width: 210,
        render: ({ status, tenderResponse }) => {
          if (
            [RESPONSE_STATES.NOT_AWARDED, RESPONSE_STATES.AWARDED].includes(
              tenderResponse?.state,
            )
          ) {
            return <TenderStatusTag status={TENDER_STATUS.AWARDED} />;
          }

          if (status === TENDER_STATUS.SHORTLISTED) {
            status = TENDER_STATUS.CLOSED;
          }
          return <TenderStatusTag status={status} />;
        },
        filters: TENDER_STATUS_FILTERS,
        filteredValue: searchParams.getAll("tenderStats"),
        key: "tenderStats",
        sorter: false,
      },

      tenderResponse: {
        title: "Миний төлөв",
        width: 160,
        render: ({ tenderResponse }) => (
          <ResponseTag status={tenderResponse?.state} />
        ),
        filters: responseFilters,
        key: "responseStats",
        filteredValue: searchParams.getAll("responseStats"),
        sorter: false,
      },

      openDate: {
        title: "Эхлэх огноо",
        width: 190,
        render: ({ publishDate }) => TableFormatters.date(publishDate),
        key: "publishDate",
      },

      registerDate: {
        title: "Бүртгэл хаах огноо",
        width: 190,
        render: ({ registerDate }) => TableFormatters.date(registerDate),
        key: "registerDate",
      },

      closeDate: {
        title: "Хаах огноо",
        width: 190,
        render: ({ closeDate }) => TableFormatters.date(closeDate),
        key: "closeDate",
      },

      reminderDate: {
        title: "Үлдсэн хугацаа",
        width: 200,
        render: ({ tillCloseDate }) => formatRemainingTime(tillCloseDate),
        key: "tillCloseDate",
      },
    };
  }, []);

  const columnLayouts = useMemo(() => {
    return {
      [SUPPLIER_TENDER_STATS.PARTICIPATED]: [
        "subscriber",
        "tenderStatus",
        "number",
        "name",
        "tenderResponse",
        "closeDate",
        "reminderDate",
      ],
      [SUPPLIER_TENDER_STATS.AWARDED]: [
        "subscriber",
        "tenderStatus",
        "number",
        "name",
        "tenderResponse",
        "openDate",
      ],
      default: [
        "subscriber",
        "number",
        "name",
        "openDate",
        "registerDate",
        "reminderDate",
      ],
    };
  }, []);

  const columns = useMemo(() => {
    const columnDefs = createColumnDefinitions(searchParams);
    const layout = columnLayouts[status] || columnLayouts.default;

    return layout.map((key) => columnDefs[key]);
  }, [status, searchParams, createColumnDefinitions, columnLayouts]);

  return useTableColumns(columns, {
    showIndex: true,
    searchParams,
  });
};
