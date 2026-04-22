import { Highlighter } from "@common/components";
import { getFilterSearchProps } from "@common/components/EnhancedTable";
import { TENDER_STATUS } from "@/modules/tenders/shared/constants";

import { SubscribersFilter } from "./filters/SubscriberFilter";
import { AccessOfficersFilter } from "./filters/AccessOfficersFilter";
import { Renderers } from "./renderer";
import { COLUMN_DEFINITIONS, COLUMN_KEYS } from "./schema";

const buildColumns = (keys, context) => {
  const { searchParams } = context;

  return keys
    .map((key) => {
      const config = COLUMN_DEFINITIONS[key];
      if (!config) return null;

      const column = {
        key,
        dataIndex: key,
        filteredValue: null,
        ...config,
      };

      switch (key) {
        case COLUMN_KEYS.SUBSCRIBER:
          column.render = (_, record) => Renderers.subscriber(record);
          column.dataIndex = ["subscriberDetails", "fullCompanyName"];
          column.filterDropdown = (props) => <SubscribersFilter {...props} />;
          column.filteredValue = searchParams.getAll("subscriber");
          break;

        case COLUMN_KEYS.NUMBER:
          column.render = (val) => (
            <Highlighter textToHighlight={val} searchWordsKey="number" />
          );
          Object.assign(
            column,
            getFilterSearchProps({ searchKey: "number" }, searchParams),
          );
          break;

        case COLUMN_KEYS.NAME:
          column.render = (_, record) =>
            Renderers.tenderName(record.tenderName);
          Object.assign(
            column,
            getFilterSearchProps({ searchKey: "tenderName" }, searchParams),
          );
          break;

        case COLUMN_KEYS.BUDGET:
          column.render = (_, record) => Renderers.currency(record.budget);
          break;

        case COLUMN_KEYS.STATS.AWARDED_AMOUNT:
          column.render = (_, { stats }) =>
            Renderers.currency({
              amount: stats.totalAwardedAmount,
              currency: stats.totalAwardedCurrency,
            });
          break;

        case COLUMN_KEYS.OFFICER:
          column.render = (_, record) => Renderers.officer(record);
          column.filterDropdown = (props) => (
            <AccessOfficersFilter {...props} />
          );
          column.filteredValue = searchParams.getAll("accessOfficer");
          break;

        case COLUMN_KEYS.STATS.REGISTERED:
          column.render = (_, r) => Renderers.responsesCount(r.stats);
          break;
        case COLUMN_KEYS.STATS.MESSAGES:
          column.render = (_, r) => Renderers.messagesCount(r.stats);
          break;
        case COLUMN_KEYS.STATS.PROPOSALS:
          column.render = (_, r) => Renderers.proposalsCount(r);
          break;
        case COLUMN_KEYS.STATS.CONFIRMED:
          column.render = (_, r) =>
            Renderers.statusText(r.stats.confirmedResponses, "success");
          break;
        case COLUMN_KEYS.STATS.WINNERS:
          column.render = (val) => Renderers.statusText(val, "success");
          break;
        case COLUMN_KEYS.STATS.REJECTED:
          column.render = (_, r) =>
            Renderers.statusText(r.stats.rejectedResponses, "error");
          break;
        case COLUMN_KEYS.STATS.LOSERS:
          column.render = (val) => Renderers.statusText(val, "error");
          break;

        case COLUMN_KEYS.DATES.PUBLISH:
        case COLUMN_KEYS.DATES.REGISTER:
        case COLUMN_KEYS.DATES.CLOSE:
        case COLUMN_KEYS.DATES.OPEN:
          column.render = (val) => Renderers.date(val);
          break;

        case COLUMN_KEYS.TIMING.EVAL_DAYS:
          column.render = (val) => Renderers.timeDiff(val);
          break;

        default:
          column.render = (val) => Renderers.text(val);
      }

      return column;
    })
    .filter(Boolean);
};

export const createTenderColumns = ({
  status,
  searchParams,
  scope = "personal",
  context,
}) => {
  const { currentUser, priceHidden } = context;

  const isSuperAdminOrPersonal =
    currentUser.role === "superadmin" || scope === "personal";

  let columnKeys = [
    COLUMN_KEYS.SUBSCRIBER,
    COLUMN_KEYS.NUMBER,
    COLUMN_KEYS.NAME,

    isSuperAdminOrPersonal && !priceHidden && COLUMN_KEYS.BUDGET,

    isSuperAdminOrPersonal &&
      status === TENDER_STATUS.AWARDED &&
      !priceHidden &&
      COLUMN_KEYS.STATS.AWARDED_AMOUNT,
    COLUMN_KEYS.DATES.PUBLISH,
    COLUMN_KEYS.DATES.REGISTER,
    COLUMN_KEYS.DATES.CLOSE,
  ];

  const openStatsGroup = [
    COLUMN_KEYS.STATS.SUPPLIER,
    COLUMN_KEYS.STATS.REGISTERED,
    COLUMN_KEYS.STATS.CONFIRMED,
    COLUMN_KEYS.STATS.REJECTED,
    COLUMN_KEYS.STATS.MESSAGES,
    COLUMN_KEYS.STATS.PROPOSALS,
  ];

  const awardedStatsGroup = [
    COLUMN_KEYS.STATS.WINNERS,
    COLUMN_KEYS.STATS.LOSERS,
  ];

  if (
    status === TENDER_STATUS.CLOSED ||
    (status === TENDER_STATUS.AWARDED && isSuperAdminOrPersonal)
  ) {
    columnKeys.push(COLUMN_KEYS.DATES.OPEN, COLUMN_KEYS.TIMING.EVAL_DAYS);
    columnKeys = columnKeys.filter((key) => key !== COLUMN_KEYS.DATES.REGISTER);
  }

  columnKeys.push(COLUMN_KEYS.OFFICER);

  const shouldShowStats =
    status === TENDER_STATUS.REGISTER_CLOSED ||
    status === TENDER_STATUS.CLOSED ||
    (status === TENDER_STATUS.OPEN && isSuperAdminOrPersonal) ||
    (status === TENDER_STATUS.AWARDED && isSuperAdminOrPersonal);

  if (shouldShowStats) {
    columnKeys.push(...openStatsGroup);
  }

  if (status === TENDER_STATUS.AWARDED && isSuperAdminOrPersonal) {
    columnKeys.push(...awardedStatsGroup);
  }

  return buildColumns(columnKeys, { searchParams });
};
