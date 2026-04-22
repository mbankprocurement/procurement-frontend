import { useSearchParams } from "react-router-dom";
import { CountBadge } from "../../../common/components";
import { useAppContext } from "@/app/providers/AppProvider";
import { isSuperAdmin } from "../../../common/utils";

export const useRadioOptions = (counts) => {
  const [searchParams] = useSearchParams();
  const { currentUser } = useAppContext();
  const status = searchParams.get("status") || "open";

  const disabled =
    !isSuperAdmin(currentUser) && !["awarded", "open"].includes(status);

  const baseOptions = [
    {
      label: (
        <div className="flex items-center gap-2">
          <span>Миний</span>
          <CountBadge count={counts?.personalCounts} />
        </div>
      ),
      value: "personal",
    },
    {
      label: (
        <div className="flex items-center gap-2">
          <span>Групп</span>
          {!disabled && <CountBadge count={counts?.groupCounts} />}
        </div>
      ),
      value: "group",
      disabled,
    },
  ];

  return baseOptions;
};
