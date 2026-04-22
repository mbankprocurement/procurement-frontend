import { Tooltip, Statistic } from "antd";
import { TimeForwardIcon } from "@/assets/icons";

const Countdown = Statistic.Countdown;

export default function TokenExpiryTooltip({ status }) {
  const { expiryDate, isPending } = status;

  if (!isPending) {
    return null;
  }

  return (
    <Tooltip
      color="white"
      title={
        <Countdown
          title="Линк идэвхитэй хугацаа:"
          valueStyle={{
            fontSize: 16,
          }}
          value={expiryDate}
        />
      }
    >
      <div className="flex items-center">
        <TimeForwardIcon />
      </div>
    </Tooltip>
  );
}
