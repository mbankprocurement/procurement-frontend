import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { formattedDateTime } from "@/modules/common/utils";

/**
 * Timeline event definitions.
 * Each entry maps to a possible step in the proposal lifecycle.
 * `condition` determines whether the event should appear.
 */
const TIMELINE_EVENTS = [
  {
    key: "awarded",
    label: "Үнийн санал шалгарсан",
    condition: (response) => response?.state === RESPONSE_STATES.AWARDED,
    getDate: (response) => response?.proposalResponsedDate,
    getUser: (response) => response?.proposalResponsedUserId?.email,
  },
  {
    key: "proposalOpened",
    label: "Санал нээсэн",
    condition: (response) => !!response?.tenderId?.proposalOpenedOfficer,
    getDate: (response) => response?.tenderId?.proposalOpenedDate,
    getUser: (response) => response?.tenderId?.proposalOpenedOfficer,
  },
  {
    key: "proposalSubmitted",
    label: "Санал ирүүлсэн",
    condition: (response) => !!response?.sentDate,
    getDate: (response) => response?.sentDate,
    getUser: () => null,
  },
  {
    key: "qualificationApproved",
    label: "Оролцох хүсэлт зөвшөөрсөн",
    condition: (response) => {
      const { qualifiedBy, qualifiedDate } = response?.qualification || {};
      return !!(qualifiedBy && qualifiedDate);
    },
    getDate: (response) => response?.qualification?.qualifiedDate,
    getUser: (response) => response?.qualification?.qualifiedBy?.email,
  },
  {
    key: "invitationSent",
    label: "Урилга илгээсэн",
    condition: () => true, // Always shown
    getDate: (response) => response?.tenderId?.publishDate,
    getUser: () => null,
  },
];

const COLORS = {
  active: "#9E77ED",
  default: "#0A0D12",
};

/**
 * Renders a single timeline item's content.
 */
function renderTimelineContent({ label, date, user }) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-[#344054]">{label}</span>
        <span className="text-xs text-[#667085]">{date}</span>
      </div>
      {user && <span className="text-xs text-[#667085]">{user}</span>}
    </div>
  );
}

/**
 * Builds the array of Ant Design Timeline items from the tender response data.
 * Filters events by their conditions, formats them, and assigns colors
 * (first/most-recent event is highlighted purple, others are dark).
 *
 * @param {Object|undefined} tenderResponse - The fetched tender response data
 * @returns {Array} Antd Timeline-compatible items array
 */
export function buildTimelineItems(tenderResponse) {
  if (!tenderResponse) {
    return [];
  }

  const activeEvents = TIMELINE_EVENTS.filter((event) =>
    event.condition(tenderResponse),
  );

  return activeEvents.map((event, index) => ({
    color: index === 0 ? COLORS.active : COLORS.default,
    children: renderTimelineContent({
      label: event.label,
      date: formattedDateTime(event.getDate(tenderResponse)),
      user: event.getUser(tenderResponse),
    }),
  }));
}
