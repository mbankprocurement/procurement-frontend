import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

// Shortlisted Badge
function ShortListedBadge() {
  return (
    <div className="flex max-w-fit items-center gap-1 rounded-lg border border-[#B2DDFF]  bg-[#EFF8FF] px-2 py-0.5">
      <div className="h-1.5 w-1.5 rounded-full bg-[#2E90FA]" />
      <div className="text-xs font-medium text-[#175CD3]">Урилга илгээсэн</div>
    </div>
  );
}

// Reproposal Send Badge
function ReproposalSendBadge() {
  return (
    <div className="flex h-6 max-w-fit items-center gap-1 rounded-lg border border-[#ABEFC6]  bg-[#ECFDF3] px-2 py-0.5">
      <div className="h-1.5 w-1.5 rounded-full bg-[#17B26A]" />
      <div className="text-xs font-medium text-[#067647]">
        Дахин санал өгсөн
      </div>
    </div>
  );
}

export function StatusCell({ record }) {
  if (
    record.state === RESPONSE_STATES.SEND_REPROPOSAL ||
    record.state === RESPONSE_STATES.AWARDED ||
    record.state === RESPONSE_STATES.NOT_AWARDED
  ) {
    return <ReproposalSendBadge />;
  }

  if (record.state === RESPONSE_STATES.NOT_SEND_REPROPOSAL) {
    return <ResponseTag status={record.state} />;
  }

  return <ShortListedBadge />;
}
