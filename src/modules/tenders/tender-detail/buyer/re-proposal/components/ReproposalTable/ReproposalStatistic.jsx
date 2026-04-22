import { useMemo } from "react";

import {
  GradientCheckIcon,
  GradientCloseIcon,
  GradientTelegramIcon,
} from "@/assets/icons";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

const StatusCard = ({ label, value, icon: Icon }) => (
  <div className="flex flex-1 justify-between rounded-lg bg-[#F5F5F5]">
    <div className="flex flex-col justify-between p-2">
      <div className="text-sm text-[#717680]">{label}</div>
      <div className="text-2xl font-bold">{value ?? "-"}</div>
    </div>
    <Icon />
  </div>
);

const STATS_CONFIG = [
  {
    label: "Урилга илгээсэн",
    key: "shortlistedCount",
    icon: GradientTelegramIcon,
  },
  {
    label: "Дахин санал өгсөн",
    key: "sendReproposalCount",
    icon: GradientCheckIcon,
  },
  {
    label: "Дахин санал өгөөгүй",
    key: "notSendReproposalsCount",
    icon: GradientCloseIcon,
  },
];

export default function ReproposalStatistic({ reproposals = [] }) {
  const statistics = useMemo(() => {
    const sendReproposalCount = reproposals.filter(
      (rep) => rep.reproposal,
    ).length;

    const notSendReproposalsCount = reproposals.filter(
      (rep) => rep.state === RESPONSE_STATES.NOT_SEND_REPROPOSAL,
    ).length;

    return {
      shortlistedCount: reproposals.length,
      sendReproposalCount,
      notSendReproposalsCount,
    };
  }, [reproposals]);

  return (
    <div className="flex gap-3">
      {STATS_CONFIG.map(({ label, key, icon }) => (
        <StatusCard
          key={label}
          label={label}
          value={statistics[key]}
          icon={icon}
        />
      ))}
    </div>
  );
}
