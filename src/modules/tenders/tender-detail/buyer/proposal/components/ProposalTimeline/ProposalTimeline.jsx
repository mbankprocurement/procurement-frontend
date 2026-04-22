import { Timeline } from "antd";

import { Loading } from "@/modules/common/components";

import { useResponseTimeline } from "./useResponseTimeline";
import { buildTimelineItems } from "./buildTimelineItems";

/**
 * Proposal Timeline Tab Content
 * Displays a chronological timeline of tender proposal events
 * (invitation → qualification → submission → opening → awarding)
 */
export default function ProposalTimeline({ tenderResponse }) {
  const { data, loading, error } = useResponseTimeline(tenderResponse?._id);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    console.error("[ProposalTimeline]", error.message);
    return (
      <div className="mx-4 mt-4 text-sm text-red-500">
        Мэдээлэл ачаалахад алдаа гарлаа
      </div>
    );
  }

  const timelineItems = buildTimelineItems(data?.tenderResponse);

  if (timelineItems.length === 0) {
    return null;
  }

  return (
    <div className="mx-4 mt-4">
      <Timeline items={timelineItems} />
    </div>
  );
}
