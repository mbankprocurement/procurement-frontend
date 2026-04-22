import { memo } from "react";
import { Button } from "antd";

const CustomRadioOption = memo(
  ({ options, value, onChange, disabled = false }) => {
    return (
      <div className="flex gap-2" role="radiogroup">
        {options.map((option) => {
          const isSelected = value === option.value;

          return (
            <Button
              key={option.value}
              className="flex h-8 w-[246px] cursor-pointer items-center justify-between rounded-md border px-2 transition-all duration-200"
              onClick={() => onChange(option.value)}
            >
              <div className="flex items-center gap-2">
                {option.icon}
                <span>{option.label}</span>
              </div>

              <div
                className="flex h-4 w-4 items-center justify-center rounded-full border"
                style={{
                  borderColor: isSelected ? "#015EEA" : "#E8E8E8",
                }}
              >
                {isSelected && (
                  <div className="h-2 w-2 rounded-full bg-[#015EEA]"></div>
                )}
              </div>
            </Button>
          );
        })}
      </div>
    );
  },
);

CustomRadioOption.displayName = "CustomRadioOption";

export default CustomRadioOption;
