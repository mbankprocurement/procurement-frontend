import { Button } from "antd";
import {
  ClockCircle,
  WavePulseIcon,
  TimesCircleIcon,
  FileClockIcon,
  FileCheckIcon,
  ActivityCircleIcon,
  ArrowsRepeatIcon,
} from "@/assets/icons";
import { TENDER_STATUS_CONFIGS, TENDER_STATUS } from "../constants";

const getConfig = (status) => {
  return TENDER_STATUS_CONFIGS[status];
};

const getIcon = (status) => {
  const iconMap = {
    [TENDER_STATUS.CREATE]: ClockCircle,
    [TENDER_STATUS.OPEN]: WavePulseIcon,
    [TENDER_STATUS.REGISTER_CLOSED]: FileCheckIcon,
    [TENDER_STATUS.CLOSED]: ActivityCircleIcon,
    [TENDER_STATUS.SHORTLISTED]: ArrowsRepeatIcon,
    [TENDER_STATUS.AWARDED]: FileClockIcon,
    [TENDER_STATUS.CANCELED]: TimesCircleIcon,
  };

  return iconMap[status];
};

export default function TenderStatusTag({
  status,
  size = "small",
  as = "div",
  ...props
}) {
  const config = getConfig(status);

  if (!config) {
    return null;
  }

  const { label, color, backgroundColor } = config;
  const Icon = getIcon(status);

  const Component = as === "button" ? Button : "div";

  return (
    <Component
      className="flex h-6 max-w-fit items-center text-nowrap rounded-lg px-2 py-0.5 text-xs font-medium leading-5"
      style={{ color, backgroundColor }}
      size={size}
      {...props}
    >
      <div className="flex items-center gap-1">
        {Icon && <Icon className="h-3 w-3" />}
        {label}
      </div>
    </Component>
  );
}
