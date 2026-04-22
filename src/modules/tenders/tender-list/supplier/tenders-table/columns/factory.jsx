import { getFilterSearchProps } from "@/modules/common/components/EnhancedTable";
import { Renderers } from "./renderer";
import { COLUMN_DEFINITIONS, COLUMN_KEYS } from "./schema";
import { SubscribersFilter } from "./filters/SubscriberFilter";

const buildColumns = (keys, context) => {
  const { searchParams } = context;

  return keys
    .map((key) => {
      const config = COLUMN_DEFINITIONS[key];
      if (!config) return null;

      // Base object from schema
      const column = {
        key,
        dataIndex: key,
        filteredValue: null,
        ...config,
      };

      // Hydrate with Renderers and Dynamic Filters
      switch (key) {
        case COLUMN_KEYS.SUBSCRIBER:
          column.render = (_, record) => Renderers.subscriber(record);
          column.filterDropdown = (props) => <SubscribersFilter {...props} />;
          column.filteredValue = searchParams.getAll("subscriber");
          break;

        case COLUMN_KEYS.NUMBER:
          column.render = (_, record) =>
            Renderers.highlighter(record.number, "number");
          column.filteredValue = searchParams.get("number");
          Object.assign(
            column,
            getFilterSearchProps({ searchKey: "number" }, searchParams),
          );
          break;

        case COLUMN_KEYS.NAME:
          column.render = (_, record) =>
            Renderers.highlighter(record.tenderName, "tenderName");
          Object.assign(
            column,
            getFilterSearchProps({ searchKey: "tenderName" }, searchParams),
          );
          break;

        case COLUMN_KEYS.TENDER_STATUS:
          column.render = (_, record) => {
            return Renderers.tenderStatus(record);
          };
          break;

        case COLUMN_KEYS.RESPONSE_STATUS:
          column.render = (_, record) => {
            return Renderers.responseStatus(record.responseStatus);
          };
          break;

        case COLUMN_KEYS.DATES.PUBLISH:
        case COLUMN_KEYS.DATES.REGISTER:
        case COLUMN_KEYS.DATES.CLOSE:
          column.render = (val) => Renderers.date(val);
          break;

        case COLUMN_KEYS.TIMING.UNTIL_CLOSE_DATE:
          column.render = (val) => Renderers.timeDiff(val);
          break;

        default:
          column.render = (val) => Renderers.text(val);
      }

      return column;
    })
    .filter(Boolean);
};

const OPEN_COLUMN_KEYS = [
  COLUMN_KEYS.SUBSCRIBER,
  COLUMN_KEYS.NUMBER,
  COLUMN_KEYS.NAME,
  COLUMN_KEYS.DATES.PUBLISH,
  COLUMN_KEYS.DATES.REGISTER,
  COLUMN_KEYS.TIMING.UNTIL_CLOSE_DATE,
];

const PARTICIPATED_COLUMN_KEYS = [
  COLUMN_KEYS.SUBSCRIBER,
  COLUMN_KEYS.TENDER_STATUS,
  COLUMN_KEYS.NUMBER,
  COLUMN_KEYS.NAME,
  COLUMN_KEYS.RESPONSE_STATUS,
  COLUMN_KEYS.DATES.CLOSE,
  COLUMN_KEYS.TIMING.UNTIL_CLOSE_DATE,
];

const HISTORY_COLUMN_KEYS = [
  COLUMN_KEYS.SUBSCRIBER,
  COLUMN_KEYS.TENDER_STATUS,
  COLUMN_KEYS.NUMBER,
  COLUMN_KEYS.NAME,
  COLUMN_KEYS.RESPONSE_STATUS,
  COLUMN_KEYS.DATES.PUBLISH,
];

export const createTenderColumns = ({ searchParams }) => {
  const status = searchParams.get("status") || "open";

  switch (status) {
    case "open":
      return buildColumns(OPEN_COLUMN_KEYS, { searchParams });
    case "participated":
      return buildColumns(PARTICIPATED_COLUMN_KEYS, { searchParams });
    case "awarded":
      return buildColumns(HISTORY_COLUMN_KEYS, { searchParams });
    default:
      return buildColumns(OPEN_COLUMN_KEYS, { status });
  }
};
