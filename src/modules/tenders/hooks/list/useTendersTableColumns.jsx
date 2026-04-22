import { useSearchParams } from "react-router-dom";
import { Tooltip } from "antd";
import dayjs from "dayjs";

import {
  getFilterSearchProps,
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";

import { TENDER_STATS } from "../../consts";
import { Envelope, LockIcon, UserBanIcon } from "../../../../assets/icons";
import {
  AccessOfficersFilter,
  SubscribersFilter,
} from "../../components/TendersTableCells";
import { Highlighter } from "../../../common/components";
import { readFileUrl } from "../../../common/utils";
import { CompanyPlaceholderEmpty } from "../../../../assets/avatars/logos";
import { useAppContext } from "@/app/providers/AppProvider";

const getColumns = (status, searchParams, currentUser, scope) => {
  const accessOfficerColumn = {
    title: "Ажилтан",
    key: "accessOfficer",
    dataIndex: "accessOfficerDetails.firstName",
    width: 180,
    render: (_, { accessOfficerDetails }) =>
      `${accessOfficerDetails?.lastName[0]}. ${accessOfficerDetails?.firstName}`,
    filterDropdown: (props) => <AccessOfficersFilter {...props} />,
    filteredValue: searchParams.getAll("accessOfficer"),
  };

  const baseColumns = [
    {
      title: "Захиалагч",
      key: "subscriber",
      dataIndex: "subscriberDetails.fullCompanyName",
      width: 290,
      fixed: "left",
      ellipsis: true,
      render: (_, { subscriberDetails }) => {
        const { fullCompanyName, profilePicture } = subscriberDetails;
        const profileUrl = profilePicture ? readFileUrl(profilePicture) : null;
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
      filterDropdown: (props) => <SubscribersFilter {...props} />,
      filteredValue: searchParams.getAll("subscriber") || null,
    },
    {
      title: "Зарын дугаар",
      key: "number",
      width: 150,
      render: ({ number }) => (
        <Highlighter textToHighlight={number} searchWordsKey="number" />
      ),
      ...getFilterSearchProps({ searchKey: "number" }, searchParams),
      filteredValue: null,
    },

    {
      title: "Худалдан авалтын нэр",
      key: "tenderName",
      width: 560,
      ellipsis: { showTitle: true },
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
      ...getFilterSearchProps({ searchKey: "tenderName" }, searchParams),
      filteredValue: null,
    },
    {
      title: "Төсөв",
      render: ({ budget }) => {
        if (!budget?.amount) {
          return "-";
        }

        const formattedAmount = new Intl.NumberFormat("en-US").format(
          Number(budget.amount),
        );

        return `${formattedAmount}₮`;
      },
      width: 200,
    },

    {
      title: "Эхлэх огноо",
      key: "publishDate",
      width: 190,
      render: ({ publishDate }) => TableFormatters.date(publishDate),
    },
    {
      title: "Бүртгэл хаах огноо",
      key: "registerDate",
      width: 190,
      render: ({ registerDate }) => TableFormatters.date(registerDate),
    },
    {
      title: "Үнийн санал өгөх огноо",
      key: "closeDate",
      width: 200,
      render: ({ closeDate }) => TableFormatters.date(closeDate),
    },
  ];

  const openTenderColumns = [
    accessOfficerColumn,
    {
      title: "Урилга явсан",
      key: "supplierCount",
      width: 150,
      render: ({ supplierCount }) => supplierCount,
      align: "center",
    },
    {
      title: "Бүртгүүлсэн",
      key: "totalResponsesCount",
      width: 140,
      render: ({ totalResponsesCount, pendingResponsesCount }) =>
        !isNumberZero(pendingResponsesCount) ? (
          <div className="flex justify-center gap-2">
            <div className="rounded-[99px] border-[0.5px] border-[#D01D26] bg-[#FEE9EA] px-1.5 text-[#D01D26]">
              <div className="flex items-center gap-1">
                <UserBanIcon />
                <span>{pendingResponsesCount}</span>
              </div>
            </div>
            <div className="">{renderNumber(totalResponsesCount)}</div>
          </div>
        ) : (
          <div className="text-center">{renderNumber(totalResponsesCount)}</div>
        ),
    },
    {
      title: "Зөвшөөрсөн",
      key: "confirmedResponsesCount",
      width: 140,
      render: ({ confirmedResponsesCount }) => (
        <span className="text-[#46A716]">
          {renderNumber(confirmedResponsesCount)}
        </span>
      ),
      align: "center",
    },
    {
      title: "Татгалзсан",
      key: "rejectedResponsesCount",
      width: 140,
      render: ({ rejectedResponsesCount }) => (
        <span className="text-[#D01D26]">
          {renderNumber(rejectedResponsesCount)}
        </span>
      ),
      align: "center",
    },
    {
      title: "Мессеж ирсэн",
      key: "totalMessagesCount",
      width: 140,
      render: ({ totalMessagesCount, unreadMessagesCount }) =>
        !isNumberZero(unreadMessagesCount) ? (
          <div className="flex justify-center gap-2">
            <div className="rounded-[99px] border-[0.5px] border-[#0150C7] bg-[#E6EFFD] px-1.5 text-[#0150C7]">
              <div className="flex items-center gap-1">
                <Envelope />
                <span>{unreadMessagesCount}</span>
              </div>
            </div>
            <div className="">{renderNumber(totalMessagesCount)}</div>
          </div>
        ) : (
          <div className="text-center">{renderNumber(totalMessagesCount)}</div>
        ),
    },
    {
      title: "Ирсэн санал",
      key: "totalProposalCount",
      width: 140,
      render: ({ totalProposalCount, isProposalOpened }) => {
        if (totalProposalCount === 0) {
          return (
            <div className="text-center">
              {renderNumber(totalProposalCount)}
            </div>
          );
        }

        return (
          <div className="flex justify-center gap-2">
            <div
              className="flex h-6 w-6 items-center rounded-[99px] border-[0.5px] px-1 "
              style={{
                borderColor: isProposalOpened ? "#C8C8C8" : "#015EEA",
                backgroundColor: isProposalOpened ? "#F2F2F2" : "#E6EFFD",
                color: isProposalOpened ? "#C8C8C8" : "#015EEA",
              }}
            >
              <LockIcon />
            </div>

            <div>{renderNumber(totalProposalCount)}</div>
          </div>
        );
      },
    },
  ];

  const closedTenderColumns = [
    ...baseColumns,
    {
      title: "Нээсэн огноо",
      key: "proposalOpenedDate",
      width: 190,
      render: ({ proposalOpenedDate }) =>
        TableFormatters.date(proposalOpenedDate),
      align: "center",
    },
    {
      title: "Үнэлсэн хугацаа",
      key: "evaluationDays",
      width: 190,
      render: ({ proposalOpenedDate }) => {
        return proposalOpenedDate ? (
          <div className="text-center">
            {dayjs().diff(proposalOpenedDate, "days")} өдөр
          </div>
        ) : (
          <div className="text-center">-</div>
        );
      },
    },
    ...openTenderColumns,
  ];

  const awardedTenderColumns = [
    {
      title: "Нээсэн огноо",
      key: "proposalOpenedDate",
      width: 190,
      render: ({ proposalOpenedDate }) =>
        TableFormatters.date(proposalOpenedDate),
      align: "center",
    },
    {
      title: "Үнэлсэн хугацаа",
      key: "evaluationDays",
      width: 190,
      render: ({ evaluationDays }) =>
        evaluationDays ? (
          <div className="text-center">{evaluationDays} өдөр</div>
        ) : (
          <div className="text-center">-</div>
        ),
    },
    ...openTenderColumns,

    {
      title: "Шалгарсан",
      key: "winnersCount",
      width: 140,
      render: ({ winnersCount }) => (
        <span className="text-[#46A716]">{renderNumber(winnersCount)}</span>
      ),
      align: "center",
    },
    {
      title: "Шалгараагүй",
      key: "notAwardedCount",
      width: 140,
      render: ({ notAwardedCount }) => (
        <span className="text-[#D01D26]">{renderNumber(notAwardedCount)}</span>
      ),
      align: "center",
    },
  ];

  function isNumberZero(number) {
    return number === 0;
  }
  function renderNumber(number) {
    return isNumberZero(number) ? "-" : number;
  }

  switch (status) {
    case TENDER_STATS.OPEN: {
      if (currentUser.role === "superadmin" || scope === "personal") {
        return [...baseColumns, ...openTenderColumns];
      }
      return [...baseColumns, accessOfficerColumn];
    }

    case TENDER_STATS.REGISTER_CLOSED: {
      return [...baseColumns, ...openTenderColumns];
    }
    case TENDER_STATS.CLOSED: {
      return closedTenderColumns;
    }
    case TENDER_STATS.AWARDED: {
      if (currentUser.role === "superadmin" || scope === "personal") {
        return [...baseColumns, ...awardedTenderColumns];
      }

      return [...baseColumns, accessOfficerColumn];
    }
    default:
      return [...baseColumns, accessOfficerColumn];
  }
};

export const useTendersTableColumns = () => {
  const [searchParams] = useSearchParams();
  const { currentUser } = useAppContext();
  const scope = searchParams.get("scope") || "mine";
  const status = searchParams.get("status") || "open";

  const columns = getColumns(status, searchParams, currentUser, scope);

  return useTableColumns(columns, { showIndex: true, searchParams });
};
