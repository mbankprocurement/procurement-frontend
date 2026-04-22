import { Button } from "antd";
import { RESPONSE_STATE_CONFIGS } from "../constants";

// ----- Utility functions -------
const getConfig = (status) => {
  return RESPONSE_STATE_CONFIGS[status];
};

export default function ResponseTag({
  status,
  size = "small",
  as = "div",
  ...props
}) {
  const config = getConfig(status);

  if (!config) {
    return null;
  }

  const {
    label,
    text: textColor,
    border: borderColor,
    icon: iconColor,
  } = config;

  const Component = as === "button" ? Button : "div";

  return (
    <Component
      className="flex h-6 max-w-fit items-center rounded-lg border px-2 py-0.5 text-xs font-medium leading-5"
      style={{
        color: textColor,
        borderColor,
      }}
      size={size}
      {...props}
    >
      <div className="flex items-center gap-1">
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: iconColor,
          }}
        />
        {label}
      </div>
    </Component>
  );
}
