import { useSearchParams } from "react-router-dom";

import { StickyContainer } from "@common/components";
import { TENDER_STATUS_CONFIGS } from "@modules/tenders/shared/constants";

import { DateFilter } from "@modules/tenders/tender-list/components";
import { StatusFilter } from "./components";

export function Header() {
  const [searchParams] = useSearchParams();

  const statusParam = searchParams.get("status") || "open";
  const headerTitle = Object.values(TENDER_STATUS_CONFIGS).find(
    (status) => status.value === statusParam,
  )?.label;

  return (
    <StickyContainer classNames="z-10 top-16" scrollThreshold={24}>
      <div className="space-y-4 py-4">
        <h3>{headerTitle}</h3>

        <div className="flex justify-between">
          <StatusFilter />
          <DateFilter />
        </div>
      </div>
    </StickyContainer>
  );
}
