import { Loading } from "@common/components";

import { useSupplierTenderData } from "./hooks";
import {
  SupplierMainHeader,
  UnqualifiedAlert,
  SupplierCancelReason,
} from "./components";
import { SupplierTenderDetailTabs } from "./tabs/SupplierTenderDetailTabs";
import { Container } from "@/components/ui/container";

/**
 * Supplier Tender Detail Page
 * Uses unified tender-detail structure with shared components
 */
const SupplierTenderDetailPage = () => {
  const { tenderData, tenderResponse, loading, error } =
    useSupplierTenderData();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <p className="flex h-screen w-full items-center justify-center text-red-500">
        Алдаа гарлаа
      </p>
    );
  }

  if (!tenderData) {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <Container className="space-y-4 bg-white">
        <UnqualifiedAlert tenderResponse={tenderResponse} />
        <SupplierCancelReason tender={tenderData} />
      </Container>

      <Container className="sticky top-16 z-10 border-b bg-white">
        <SupplierMainHeader
          tender={tenderData}
          tenderResponse={tenderResponse}
        />
      </Container>
      <SupplierTenderDetailTabs
        tender={tenderData}
        tenderResponse={tenderResponse}
      />
    </div>
  );
};

export { SupplierTenderDetailPage as Component };
