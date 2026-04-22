import { Tooltip } from "antd";
import { Highlighter } from "@common/components";
import { TableFormatters } from "@common/components/EnhancedTable";
import { readFileUrl } from "@common/utils";
import { CompanyPlaceholderEmpty } from "@/assets/avatars/logos";

export const CURRENCY_SYMBOL_MAP = {
  mnt: "₮",
  usd: "$",
  cny: "¥",
};

export const formatCurrency = (money) => {
  if (!money?.amount) {
    return <div className="mr-2 text-end">-</div>;
  }
  const { amount, currency = "mnt" } = money;

  return (
    <div className="mr-2 text-end">
      {new Intl.NumberFormat("en-US").format(Number(amount))}{" "}
      {CURRENCY_SYMBOL_MAP[currency]}
    </div>
  );
};

export const renderDate = (date) => TableFormatters.date(date);

export const renderSubscriber = (subscriber) => {
  if (!subscriber) return "-";
  const { fullCompanyName, profilePicture } = subscriber;
  const avatar = profilePicture ? readFileUrl(profilePicture) : null;

  return (
    <div className="flex gap-2">
      {TableFormatters.avatar(
        avatar,
        fullCompanyName,
        <CompanyPlaceholderEmpty />,
      )}
      {fullCompanyName}
    </div>
  );
};

export const renderTenderName = (name) => (
  <Tooltip title={name}>
    <span>
      <Highlighter textToHighlight={name} searchWordsKey="tenderName" />
    </span>
  </Tooltip>
);

export const renderTimeDiff = (ms) => {
  if (!ms || ms <= 0) return "-";

  const diffMinutes = Math.floor(ms / (1000 * 60));
  const diffHours = Math.floor(ms / (1000 * 60 * 60));
  const diffDays = Math.floor(ms / (1000 * 60 * 60 * 24));

  if (diffMinutes < 60) {
    return `${diffMinutes} минут`;
  }

  if (diffHours < 24) {
    return `${diffHours} цаг`;
  }
  return `${diffDays} өдөр`;
};

export const renderText = (val) => val || "-";
