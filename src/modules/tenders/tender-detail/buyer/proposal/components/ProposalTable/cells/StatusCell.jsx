import { Button } from "antd";

import { ClipboardEditIcon } from "@/assets/icons";
import {
  RESPONSE_STATES,
  TENDER_STATUS,
} from "@/modules/tenders/shared/constants";

// Status badge for awarded proposals
function AwardedBadge() {
  return (
    <div className="flex max-w-fit items-center gap-1 rounded-lg border border-[#ABEFC6] bg-[#ECFDF3] px-2 py-0.5 text-xs">
      <div className="h-1.5 w-1.5 rounded-full bg-[#17B26A]" />
      <span className="font-medium text-[#067647]">Шалгарсан</span>
    </div>
  );
}

// Status badge for not awarded proposals
function NotAwardedBadge() {
  return (
    <div className="flex max-w-fit items-center gap-1 rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-2 py-0.5 text-xs">
      <div className="h-1.5 w-1.5 rounded-full bg-[#F04438]" />
      <span className="font-medium text-[#B42318]">Шалгараагүй</span>
    </div>
  );
}

function ShortListedBadge() {
  return (
    <div className="flex max-w-fit items-center gap-1 rounded-lg border border-[#D9D6FE] bg-[#F4F3FF] px-2 py-0.5 text-xs">
      <div className="h-1.5 w-1.5 rounded-full bg-[#7A5AF8]" />
      <span className="font-medium text-[#5925DC]">Дахин санал</span>
    </div>
  );
}

// Button for pending decision
function DecisionButton({ onClick, disabled }) {
  return (
    <Button
      size="small"
      className="max-w-fit rounded-lg border border-[#015EEA] text-xs font-medium text-[#015EEA]"
      style={{
        maxWidth: "fit-content",
        color: "#015EEA",
        border: "1px solid #015EEA",
        borderRadius: "8px",
        fontSize: "12px",
        fontWeight: "500",
      }}
      icon={<ClipboardEditIcon className="flex items-center" />}
      onClick={onClick}
      disabled={disabled}
    >
      Шийдвэр гаргах
    </Button>
  );
}

export default function StatusCell({ record, tenderData, onAwardClick }) {
  const isActionDisabled =
    tenderData.status === TENDER_STATUS.AWARDED ||
    tenderData.status === TENDER_STATUS.CANCELED;

  const handleClick = () => onAwardClick(record);

  // Shortlisted
  if (record.isShortlisted) {
    return <ShortListedBadge />;
  }

  // Already awarded
  if (record.state === RESPONSE_STATES.AWARDED) {
    return <AwardedBadge />;
  }

  // Not awarded
  if (record.state === RESPONSE_STATES.NOT_AWARDED) {
    return <NotAwardedBadge />;
  }

  // Pending decision
  return <DecisionButton onClick={handleClick} disabled={isActionDisabled} />;
}
