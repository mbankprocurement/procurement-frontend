import { Loading } from "@common/components";
import { Section } from "@/modules/layout/shared/Section";

import { useBuyerTenderData } from "./hooks";
import { BuyerMainHeader } from "./components";
import CancelReason from "./components/CancelReason";
import { TENDER_STATUS } from "../../shared/constants";
import { BuyerTenderDetailTabs } from "./tabs/BuyerTenderDetailTabs";

const BuyerTenderDetailPage = () => {
  const { tenderData, loading, error } = useBuyerTenderData();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <Section>
        <p className="flex justify-center text-red-500">{error.message}</p>
      </Section>
    );
  }

  const { status } = tenderData;

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <Section className="border-b" gap={false} sticky top="top-16">
        <BuyerMainHeader tender={tenderData} />
      </Section>

      {status === TENDER_STATUS.CANCELED && (
        <Section className="border-b">
          <CancelReason tender={tenderData} />
          {tenderData.innerCancelReason && (
            <CancelReason tender={tenderData} type="inner" />
          )}
        </Section>
      )}

      <Section fullWidth gap={false}>
        <BuyerTenderDetailTabs tender={tenderData} />
      </Section>
    </div>
  );
};

export { BuyerTenderDetailPage as Component };
