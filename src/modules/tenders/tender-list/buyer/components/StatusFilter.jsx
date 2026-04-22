import { Radio } from "antd";
import { useSearchParams } from "react-router-dom";

import { useAppContext } from "@/app/providers/AppProvider";
import { CountBadge } from "@/modules/common/components/";
import { useTenderCounts, useScopeFilter } from "../hooks";

export const StatusFilter = () => {
  const { currentUser } = useAppContext();
  const { currentScope, updateScope } = useScopeFilter();
  const [statusParam] = useSearchParams();

  const { tenderCounts } = useTenderCounts();

  const shouldHideFilter =
    currentUser.role !== "superadmin" &&
    !["awarded", "open"].includes(statusParam.get("status"));

  if (shouldHideFilter) {
    return null;
  }

  const optionsData = [
    {
      value: "personal",
      label: "Миний",
      count: tenderCounts?.personalCounts,
    },
    {
      value: "group",
      label: "Групп",
      count: tenderCounts?.groupCounts,
    },
  ];

  const radioOptions = optionsData.map((opt) => ({
    value: opt.value,
    label: (
      <div className="flex items-center gap-2">
        <span>{opt.label}</span>
        <CountBadge count={opt.count} />
      </div>
    ),
  }));

  return (
    <Radio.Group
      options={radioOptions}
      value={currentScope}
      optionType="button"
      buttonStyle="solid"
      onChange={(e) => updateScope(e.target.value)}
    />
  );
};
