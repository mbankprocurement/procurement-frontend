import { useSearchParams } from "react-router-dom";
import { CountBadge, StickyContainer } from "@/modules/common/components";

import {
  SUPPLIER_TENDER_STATS,
  SUPPLIER_TENDER_TITLE,
} from "@modules/tenders/tender-list/constants";
import { DateFilter } from "@modules/tenders/tender-list/components";

export default function SupplierListHeader({ pagination }) {
  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status") || SUPPLIER_TENDER_STATS.OPEN;
  const title = SUPPLIER_TENDER_TITLE[statusParam];

  return (
    <StickyContainer classNames="z-10 top-16" scrollThreshold={24}>
      <div className="mx-[50px]">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <h3>{title}</h3>
            <CountBadge count={pagination?.total} />
          </div>

          <DateFilter />
        </div>
      </div>
    </StickyContainer>
  );
}
