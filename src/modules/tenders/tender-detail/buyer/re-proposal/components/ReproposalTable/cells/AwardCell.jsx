import { Button } from "antd";

import { ClipboardEditIcon } from "@/assets/icons";
import {
  TENDER_STATUS,
  RESPONSE_STATES,
} from "@/modules/tenders/shared/constants";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";

// Status badge for awarded proposals
function AwardedBadge() {
  return (
    <div className="flex h-6 max-w-fit items-center gap-1 rounded-lg border border-[#ABEFC6] bg-[#ECFDF3] px-2 py-0.5 text-xs">
      <div className="h-1.5 w-1.5 rounded-full bg-[#17B26A]" />
      <span className="font-medium text-[#067647]">Шалгарсан</span>
    </div>
  );
}

// Status badge for not awarded proposals
function NotAwardedBadge() {
  return (
    <div className="flex h-6 max-w-fit items-center gap-1 rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-2 py-0.5 text-xs">
      <div className="h-1.5 w-1.5 rounded-full bg-[#F04438]" />
      <span className="font-medium text-[#B42318]">Шалгараагүй</span>
    </div>
  );
}

// Button for pending decision
function DecisionButton({ onClick, disabled }) {
  return (
    <Button
      size="small"
      className="max-w-fit rounded-lg border-[#015EEA] text-xs font-medium text-[#015EEA]"
      icon={<ClipboardEditIcon className="flex items-center" />}
      onClick={onClick}
      disabled={disabled}
    >
      Шийдвэр гаргах
    </Button>
  );
}

export function AwardCell({ record, tenderData, onAwardClick }) {
  const isActionDisabled =
    tenderData.status === TENDER_STATUS.AWARDED ||
    tenderData.status === TENDER_STATUS.CANCELED;

  const handleClick = () => onAwardClick(record);

  // Already awarded
  if (record.state === RESPONSE_STATES.AWARDED) {
    return <AwardedBadge />;
  }

  // Not awarded - can be changed
  if (record.state === RESPONSE_STATES.NOT_AWARDED) {
    return <NotAwardedBadge />;
  }

  // Pending decision
  return <DecisionButton onClick={handleClick} disabled={isActionDisabled} />;
}
