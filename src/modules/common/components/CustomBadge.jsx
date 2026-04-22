import { Badge } from "antd";
import { cn } from "@/lib/utils";

export default function CountBadge({
  count = 0,
  classNames = {},
  showZero = false,
}) {
  const validCount = isNaN(Number(count)) ? 0 : Number(count);

  if (validCount === 0) return null;

  return (
    <Badge
      count={
        <span
          className={cn(
            "rounded-[99px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] px-2",
            classNames.container,
          )}
        >
          <span
            className={cn("text-xs leading-5 text-[#111111]", classNames.text)}
          >
            {validCount}
          </span>
        </span>
      }
      overflowCount={1000}
      showZero={showZero}
    />
  );
}
