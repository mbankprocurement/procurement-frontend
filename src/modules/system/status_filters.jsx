import { useSearchParams } from "react-router-dom";
import { Radio } from "antd";

import { CountBadge } from "../common/components";
import { cn } from "../../lib/utils";
import { CheckCircle, TimesCircleOutlined } from "../../assets/icons";

function RadioButton({ value, count, label, prefix, isActive }) {
  const className = cn(!isActive && "text-[#111111B2]");
  return (
    <Radio.Button value={value} className={className}>
      <RadioItem
        label={label}
        prefix={prefix}
        count={count}
        isActive={isActive}
      />
    </Radio.Button>
  );
}

function RadioItem({ label, prefix, count, isActive }) {
  return (
    <div className="flex items-center gap-1">
      {prefix}
      <div className="flex items-center gap-2">
        <span>{label}</span>
        <CountBadge
          count={count}
          classNames={{
            container: isActive && "bg-[#FFFFFF66]",
            text: isActive && "text-white",
          }}
        />
      </div>
    </div>
  );
}

export function StatusFilters({ active, inactive }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "active";
  const isActive = status === "active";

  const handleChange = (e) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("status", e.target.value);
    setSearchParams(newParams);
  };

  return (
    <Radio.Group buttonStyle="solid" value={status} onChange={handleChange}>
      <RadioButton
        value="active"
        label="Идэвхтэй"
        prefix={<CheckCircle />}
        count={active}
        isActive={status === "active"}
      />
      <RadioButton
        value="inactive"
        className={cn(isActive && "text-[#111111B2]")}
        label="Идэвхгүй"
        prefix={<TimesCircleOutlined />}
        count={inactive}
        isActive={status === "inactive"}
      />
    </Radio.Group>
  );
}
