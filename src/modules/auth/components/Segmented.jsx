import { BuildingsIcon, UserIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export function CustomSegmented({ segmentValue, handleSegmentChange }) {
  const options = [
    {
      value: 0,
      label: "Байгууллага",
      icon: BuildingsIcon,
    },
    {
      value: 1,
      label: "Хувь хүн",
      icon: UserIcon,
    },
  ];

  return (
    <div className="flex w-full">
      {options.map((option, index) => {
        const Icon = option.icon;
        const isSelected = segmentValue === option.value;
        const isFirst = index === 0;
        const isLast = index === options.length - 1;

        return (
          <button
            key={option.value}
            onClick={() => handleSegmentChange(option.value)}
            className={cn(
              "border-border flex flex-1 items-center justify-center gap-2 border py-3 transition-colors",
              isFirst && "rounded-l-lg",
              isLast && "rounded-r-lg border-l-0",
              !isFirst && !isLast && "border-l-0",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-background text-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-5" weight={isSelected ? "fill" : "regular"} />
            <span className="text-sm font-medium">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
