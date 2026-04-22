import { useAppContext } from "@/app/providers/AppProvider";
import { hasFullTenderAccess } from "@/modules/tenders/shared/utils";
import { Divider, Avatar } from "antd";

import { formattedDateTime, readFileUrl } from "@common/utils";
import {
  CalendarClockIcon,
  CalendarTimesAltIcon,
  DoorOpenIcon,
  ListIcon,
  WalletIcon,
} from "@/assets/icons";

// Config key constants
export const CONFIG_KEYS = {
  SUBSCRIBER: "subscriber",
  PROCUREMENT_METHOD: "procurementMethod",
  ANNOUNCE_TYPE: "announceType",
  BUDGET: "budget",
  PUBLISH_DATE: "publishDate",
  REGISTER_DATE: "registerDate",
  CLOSE_DATE: "closeDate",
  START_DATE: "startDate",
  END_DATE: "endDate",
  TOTAL_AWARDED_AMOUNT: "totalAwardedAmount",
  RE_START_DATE: "reproposal.period.startDate",
  RE_END_DATE: "reproposal.period.endDate",
};

const CURRENCY_MAP = {
  mnt: "₮",
  usd: "$",
  cny: "¥",
};

const VISIBILITY_RULES = {
  ALL: "all",
  BUYER_ONLY: "buyerOnly",
  SUPPLIER_EXCLUDED: "supplierExcluded",
  FULL_ACCESS_ONLY: "fullAccessOnly",
};

/**
 * Base configuration for all content header items
 * Each config has visibility rules and data access paths
 */
const HEADER_CONFIGS = [
  {
    key: CONFIG_KEYS.SUBSCRIBER,
    path: "subscriber.fullCompanyName",
    title: "Захиалагч",
    img: "subscriber.profilePicture",
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.PROCUREMENT_METHOD,
    path: "procurementMethod",
    title: "Төрөл",
    icon: <ListIcon className="text-[#000000]" />,
    mapper: (value) => TENDER_METHODS_MAP.get(value),
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: true,
  },
  {
    key: CONFIG_KEYS.ANNOUNCE_TYPE,
    path: "announceType",
    title: "Зарласан хэлбэр",
    icon: <DoorOpenIcon className="text-black" />,
    mapper: (value) => TENDER_ANNOUNCE_TYPES_MAP.get(value),
    visibility: VISIBILITY_RULES.SUPPLIER_EXCLUDED, // Suppliers don't see this
    showWhenEmpty: true,
  },
  {
    key: CONFIG_KEYS.BUDGET,
    path: "budget.amount",
    title: "Төсөв",
    icon: <WalletIcon />,
    mapper: (value) => {
      if (!value) return "-";
      return formatCurrency(value);
    },
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: true, // Always show budget even if empty (shows "-")
  },
  {
    key: CONFIG_KEYS.PUBLISH_DATE,
    path: "publishDate",
    title: "Эхлэх огноо",
    icon: <CalendarClockIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.REGISTER_DATE,
    path: "registerDate",
    title: "Бүртгэл хаах огноо",
    icon: <CalendarTimesAltIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.CLOSE_DATE,
    path: "closeDate",
    title: "Үнийн санал өгөх огноо",
    icon: <CalendarTimesAltIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.START_DATE,
    path: "tenderInvitation.period.startDate",
    title: "Дахин санал эхлэх огноо",
    icon: <CalendarClockIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.END_DATE,
    path: "tenderInvitation.period.endDate",
    title: "Дахин санал дуусах огноо",
    icon: <CalendarTimesAltIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },

  {
    key: CONFIG_KEYS.RE_START_DATE,
    path: "reproposal.period.startDate",
    title: "Дахин санал эхлэх огноо",
    icon: <CalendarClockIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },
  {
    key: CONFIG_KEYS.RE_END_DATE,
    path: "reproposal.period.endDate",
    title: "Дахин санал дуусах огноо",
    icon: <CalendarTimesAltIcon />,
    mapper: formattedDateTime,
    visibility: VISIBILITY_RULES.ALL,
    showWhenEmpty: false,
  },

  {
    key: CONFIG_KEYS.TOTAL_AWARDED_AMOUNT,
    path: "awardedTotal",
    title: "Шалгарсан",
    icon: <WalletIcon />,
    mapper: (awardedTotal) => {
      if (!awardedTotal) {
        return <div className="mr-2">-</div>;
      }

      const { mnt, usd, cny } = awardedTotal;
      let amount, currency;
      if (mnt > 0) {
        amount = mnt;
        currency = "mnt";
      } else if (usd > 0) {
        amount = usd;
        currency = "usd";
      } else {
        amount = cny;
        currency = "cny";
      }
      return (
        <div className="mr-2">
          {`${new Intl.NumberFormat("en-US").format(Number(amount))} ${CURRENCY_MAP[currency]}`}
        </div>
      );
    },
    visibility: VISIBILITY_RULES.FULL_ACCESS_ONLY, // Only show with full access
    showWhenEmpty: true,
  },
];

/**
 * Predefined config sets for common use cases
 */
export const PREDEFINED_CONFIGS = {
  BUYER_FULL: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.ANNOUNCE_TYPE,
    CONFIG_KEYS.BUDGET,
    CONFIG_KEYS.PUBLISH_DATE,
    CONFIG_KEYS.REGISTER_DATE,
    CONFIG_KEYS.CLOSE_DATE,
    CONFIG_KEYS.TOTAL_AWARDED_AMOUNT,
  ],

  // Buyer config without awarded amount (for restricted access)
  BUYER_STANDARD: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.ANNOUNCE_TYPE,
    CONFIG_KEYS.BUDGET,
    CONFIG_KEYS.PUBLISH_DATE,
    CONFIG_KEYS.REGISTER_DATE,
    CONFIG_KEYS.CLOSE_DATE,
  ],

  // Common configs (what suppliers see by default) - no budget for suppliers
  COMMON: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.PUBLISH_DATE,
    CONFIG_KEYS.REGISTER_DATE,
    CONFIG_KEYS.CLOSE_DATE,
  ],

  // Re-proposal configs
  RE_PROPOSAL: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.ANNOUNCE_TYPE,
    CONFIG_KEYS.BUDGET,
    CONFIG_KEYS.START_DATE,
    CONFIG_KEYS.END_DATE,
    CONFIG_KEYS.TOTAL_AWARDED_AMOUNT,
  ],

  // Supplier restricted (no announce type, no budget)
  SUPPLIER: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.CLOSE_DATE,
  ],

  // Supplier re-proposal
  SUPPLIER_RE_PROPOSAL: [
    CONFIG_KEYS.SUBSCRIBER,
    CONFIG_KEYS.PROCUREMENT_METHOD,
    CONFIG_KEYS.START_DATE,
    CONFIG_KEYS.END_DATE,
    CONFIG_KEYS.RE_START_DATE,
    CONFIG_KEYS.RE_END_DATE,
  ],
};

const getValueByPath = (obj, path) =>
  path.split(".").reduce((acc, key) => acc?.[key], obj);

const HeaderItem = ({ title, value, imgUrl, icon }) => {
  return (
    <div className="flex gap-3 ">
      <Avatar
        src={imgUrl}
        className="h-10 w-10 flex-shrink-0 border-none bg-[#F2F2F2]"
        icon={icon}
        alt={imgUrl ? `${title} зураг` : ""}
      />

      <div className="flex flex-col gap-0.5">
        <span className="truncate text-sm text-[#11111173]">{title}</span>
        <span className="truncate text-sm font-semibold text-[#111111E5]">
          {value}
        </span>
      </div>
    </div>
  );
};

const filterConfigsByVisibility = (configs, currentUser, hasFullAccess) => {
  return configs.filter((config) => {
    const { visibility } = config;

    // Check visibility rules
    switch (visibility) {
      case VISIBILITY_RULES.SUPPLIER_EXCLUDED:
        if (currentUser.isSupplier) return false;
        break;
      case VISIBILITY_RULES.FULL_ACCESS_ONLY:
        if (!hasFullAccess) return false;
        break;
      case VISIBILITY_RULES.ALL:
      default:
        // Always visible
        break;
    }

    return true;
  });
};

export default function TenderHeader({ data, configs = "", mode = "auto" }) {
  const { currentUser } = useAppContext();

  const hasFullAccess = useMemo(
    () => hasFullTenderAccess(data, currentUser),
    [data, currentUser],
  );

  // Resolve configs from keys or use provided config objects
  const resolvedConfigs = useMemo(() => {
    if (mode === "manual") {
      // Assume configs are full config objects
      return configs;
    }

    // Configs are keys - look up in HEADER_CONFIGS
    const configKeys = Array.isArray(configs) ? configs : [];
    return HEADER_CONFIGS.filter((baseConfig) =>
      configKeys.includes(baseConfig.key),
    );
  }, [configs, mode]);

  if (!resolvedConfigs.length) {
    return null;
  }

  // Apply visibility filters in auto mode
  const visibleConfigs =
    mode === "auto"
      ? filterConfigsByVisibility(resolvedConfigs, currentUser, hasFullAccess)
      : resolvedConfigs;

  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      <div className="grid w-full grid-cols-4 items-center gap-6">
        {visibleConfigs.map((config) => {
          const { key, path, img, title, icon, mapper, showWhenEmpty } = config;

          const configValue = getValueByPath(data, path);
          const imgValue = img ? getValueByPath(data, img) : null;
          const imgUrl = imgValue ? readFileUrl(imgValue) : null;

          // Skip if no value and config shouldn't show when empty
          if (!configValue && !showWhenEmpty) {
            return null;
          }

          const value = mapper ? mapper(configValue) : configValue;

          return (
            <div key={key} className="flex items-center gap-6">
              <HeaderItem
                title={title}
                value={value}
                imgUrl={imgUrl}
                icon={icon}
              />

              <Divider type="vertical" className="ml-auto h-8 text-[#E8E8E8]" />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
