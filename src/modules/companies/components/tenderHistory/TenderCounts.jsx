import { Skeleton } from "antd";

// Move titleMap outside component to avoid recreation on each render
const TENDER_METRICS = {
  totalResponsesCount: {
    color: "#04187E",
    label: "Оролцох хүсэлт илгээсэн",
  },
  rejectedResponsesCount: {
    color: "#AE1820",
    label: "Оролцох хүсэлт татгалзсан",
  },
  confirmedResponsesCount: {
    color: "#00474F",
    label: "Оролцох хүсэлт зөвшөөрсөн",
  },
  totalProposalCount: {
    color: "#411A77",
    label: "Санал илгээсэн",
  },
  notSendProposalCount: {
    color: "#871400",
    label: "Санал өгөөгүй",
  },
  awardedCount: {
    color: "#3A8B12",
    label: "Шалгарсан",
  },
  notAwardedCount: {
    color: "#871400",
    label: "Шалгараагүй",
  },
};

const METRIC_ORDER = [
  "totalResponsesCount",
  "rejectedResponsesCount",
  "confirmedResponsesCount",
  "totalProposalCount",
  "notSendProposalCount",
  "awardedCount",
  "notAwardedCount",
];

const CountBox = ({ metricKey, count }) => {
  const metric = TENDER_METRICS[metricKey];

  if (!metric) return null;

  return (
    <div
      className="flex flex-1 flex-col justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3"
      role="article"
      aria-label={`${metric.label}: ${count ?? 0}`}
    >
      <span className="text-sm leading-tight text-gray-700">
        {metric.label}
      </span>
      <span
        className="text-2xl font-semibold tabular-nums"
        style={{ color: metric.color }}
        aria-hidden="true"
      >
        {count ?? 0}
      </span>
    </div>
  );
};

const TenderCounts = ({ counts = {}, loading = false }) => {
  if (loading) {
    return (
      <div
        className="flex w-full gap-4"
        aria-busy="true"
        aria-label="Loading tender counts"
      >
        {METRIC_ORDER.map((key) => (
          <div key={key} className="flex-1">
            <Skeleton.Node active className="h-[70px] w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"
      role="region"
      aria-label="Tender statistics"
    >
      {METRIC_ORDER.map((key) => (
        <CountBox key={key} metricKey={key} count={counts[key]} />
      ))}
    </div>
  );
};

export default TenderCounts;
