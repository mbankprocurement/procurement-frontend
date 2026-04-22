import { Loading } from "@common/components";
import { Container } from "@/components/ui/container";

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
    return <p className="flex justify-center text-red-500">{error.message}</p>;
  }

  const { status } = tenderData;

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <div className="sticky top-16 z-10 border-b bg-white">
        <Container>
          <BuyerMainHeader tender={tenderData} />
        </Container>
      </div>

      {status === TENDER_STATUS.CANCELED && (
        <div className="border-b">
          <Container>
            <CancelReason tender={tenderData} />
            {tenderData.innerCancelReason && (
              <CancelReason tender={tenderData} type="inner" />
            )}
          </Container>
        </div>
      )}

      <BuyerTenderDetailTabs tender={tenderData} />
    </div>
  );
};

export { BuyerTenderDetailPage as Component };
