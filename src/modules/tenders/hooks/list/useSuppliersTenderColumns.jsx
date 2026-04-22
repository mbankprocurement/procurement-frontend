import { useSearchParams } from "react-router-dom";
import { memo, useCallback } from "react";
import { Tooltip } from "antd";

import {
  getFilterSearchProps,
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";
import { Highlighter } from "../../../common/components";
import { readFileUrl, TenderStatusUtils } from "../../../common/utils";
import { CompanyPlaceholderEmpty } from "../../../../assets/avatars/logos";
import { SubscribersForSupplier } from "../../components/TendersTableCells";
import { TENDER_RESPONSE_STATUS } from "../../../common/consts";
import TenderStatusTag from "../../shared/components/TenderStatusTag";
import ResponseTag from "../../shared/components/ResponseTag";

const tenderResponseStatusUtils = new TenderStatusUtils(TENDER_RESPONSE_STATUS);

const SUPPLIER_TENDER_STATS = {
  PARTICIPATED: "participated",
  AWARDED: "awarded",
};

export const useSuppliersTenderColumns = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status") || "open";

  const getColumns = useCallback(
    (status) => {
      const subscriberColumn = {
        title: "Захиалагч",
        key: "subscriber",
        dataIndex: "subscriberDetails.fullCompanyName",
        width: 290,
        fixed: "left",
        ellipsis: true,
        render: (_, { subscriberDetails }) => {
          const { fullCompanyName, profilePicture } = subscriberDetails;
          const profileUrl = profilePicture
            ? readFileUrl(profilePicture)
            : null;
          return (
            <div className=" flex gap-2">
              {TableFormatters.avatar(
                profileUrl,
                fullCompanyName,
                <CompanyPlaceholderEmpty />,
              )}
              {fullCompanyName}
            </div>
          );
        },
        filterDropdown: (props) => <SubscribersForSupplier {...props} />,
        filteredValue: searchParams.getAll("subscriber") || null,
      };
      const numberColumn = {
        title: "Зарын дугаар",
        width: 150,
        key: "number",
        render: ({ number }) => (
          <Highlighter textToHighlight={number} searchWordsKey="number" />
        ),
        ...getFilterSearchProps({ searchKey: "number" }, searchParams),
        filteredValue: null,
      };

      const nameColumn = {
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
      };

      const tenderStatusColumn = {
        title: "Зарын төлөв",
        width: 200,
        render: ({ status }) => <TenderStatusColumn status={status} />,
        filters: [
          {
            text: "Идэвхтэй",
            value: "open",
          },
          {
            text: "Бүртгэл хаасан",
            value: "registerClosed",
          },
          {
            text: "Үнэлгээ хийж байгаа",
            value: "closed",
          },
        ],
        filteredValue: searchParams.getAll("tenderStats"),
        key: "tenderStats",
        sorter: false,
      };

      const tenderResponseColumn = {
        title: "Миний төлөв",
        width: 150,
        render: ({ tenderResponseStatus }) => (
          <TenderResponseColumn tenderResponseStatus={tenderResponseStatus} />
        ),
        filters: tenderResponseStatusUtils.getValuesWithKey("text"),
        key: "responseStats",
        filteredValue: searchParams.getAll("responseStats"),
        sorter: false,
      };

      const openDateColumn = {
        title: "Эхлэх огноо",
        width: 190,
        render: ({ publishDate }) => TableFormatters.date(publishDate),
        key: "publishDate",
      };

      const registerDateColumn = {
        title: "Бүртгэл хаах огноо",
        width: 190,
        render: ({ registerDate }) => TableFormatters.date(registerDate),
        key: "registerDate",
      };

      const closeDateColumn = {
        title: "Хаах огноо",
        width: 190,
        render: ({ closeDate }) => TableFormatters.date(closeDate),
        key: "closeDate",
      };

      const reminderDateColumn = {
        title: "Үлдсэн хугацаа",
        width: 200,
        render: ({ tillCloseDate }) => {
          if (tillCloseDate > 30) {
            const months = Math.floor(tillCloseDate / 30);
            const days = tillCloseDate % 30;

            if (days === 0) {
              return <span>{months} сар</span>;
            }
            return (
              <span>
                {months} сар {days} өдөр
              </span>
            );
          }
          if (tillCloseDate <= 0) {
            return <span>0</span>;
          }

          return <span>{tillCloseDate} өдөр</span>;
        },
        key: "tillCloseDate",
      };

      let columns;

      switch (status) {
        case SUPPLIER_TENDER_STATS.PARTICIPATED:
          columns = [
            subscriberColumn,
            tenderStatusColumn,
            numberColumn,
            nameColumn,
            tenderResponseColumn,
            closeDateColumn,
            reminderDateColumn,
          ];
          break;
        case SUPPLIER_TENDER_STATS.AWARDED:
          columns = [
            subscriberColumn,
            tenderStatusColumn,
            numberColumn,
            nameColumn,
            tenderResponseColumn,
            openDateColumn,
          ];
          break;
        default:
          columns = [
            subscriberColumn,
            numberColumn,
            nameColumn,
            openDateColumn,
            registerDateColumn,
            reminderDateColumn,
          ];
          break;
      }

      return columns;
    },
    [searchParams],
  );

  const columns = getColumns(status);

  return useTableColumns(columns, {
    showIndex: true,
    searchParams,
  });
};

const TenderStatusColumn = memo(({ status }) => {
  return <TenderStatusTag status={status} />;
});

TenderStatusColumn.displayName = "TenderStatusColumn";

const TenderResponseColumn = memo(({ tenderResponseStatus }) => {
  return <ResponseTag status={tenderResponseStatus} />;
});

TenderResponseColumn.displayName = "TenderResponseColumn";
