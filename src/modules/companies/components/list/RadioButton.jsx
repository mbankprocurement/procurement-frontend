import { cn } from "../../../../lib/utils";
import { Radio } from "antd";
import { CountBadge } from "../../../common/components";

export const RadioButton = ({ text, value, Icon, selectedValue, count }) => {
  const isSelected = selectedValue === value;
  const activeStyle = cn(isSelected ? "text-white" : "text-[#111111B2]");

  return (
    <Radio.Button value={value}>
      <div className="flex items-center">
        <Icon className={cn("h-4 w-4", activeStyle)} />
        <span className="ml-[3px]">{text}</span>
        <span className="ml-2">
          <CountBadge
            count={count}
            classNames={{
              text: activeStyle,
              container: "bg-[#FFFFFF66]",
            }}
          />
        </span>
      </div>
    </Radio.Button>
  );
};
