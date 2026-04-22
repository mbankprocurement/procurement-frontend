import { Button, Radio } from "antd";

import { CheckCircleIcon, TimesCircleIcon } from "@/assets/icons";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

/**
 * DecisionSelector Component
 * Radio button group for award/not-award decision
 *
 * @param {Object} props
 * @param {string} props.value - Current decision value
 * @param {Function} props.onChange - Callback when decision changes
 * @param {boolean} props.disableAwarded - Disable the awarded option
 */
export default function DecisionSelector({
  value,
  onChange,
  disableAwarded = false,
}) {
  const awardedValue = RESPONSE_STATES.AWARDED;
  const notAwardedValue = RESPONSE_STATES.NOT_AWARDED;

  return (
    <div className="flex gap-3">
      <Button
        className="flex flex-1 justify-between rounded-lg border px-3 py-1.5"
        onClick={() => onChange?.(awardedValue)}
        disabled={disableAwarded}
      >
        <div className="flex items-center gap-2">
          <CheckCircleIcon />
          <span>Шалгарсан</span>
        </div>
        <Radio checked={value === awardedValue} disabled={disableAwarded} />
      </Button>

      <Button
        className="flex flex-1 justify-between rounded-lg border px-3 py-1.5"
        onClick={() => onChange?.(notAwardedValue)}
      >
        <div className="flex items-center gap-2">
          <TimesCircleIcon className="h-5 w-5 text-[#F5222D]" />
          <span>Шалгараагүй</span>
        </div>
        <Radio checked={value === notAwardedValue} />
      </Button>
    </div>
  );
}
