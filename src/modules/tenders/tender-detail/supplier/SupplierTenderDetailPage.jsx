import { Loading } from "@common/components";
import { Section } from "@/modules/layout/shared/Section";

import { useSupplierTenderData } from "./hooks";
import {
  SupplierMainHeader,
  UnqualifiedAlert,
  SupplierCancelReason,
} from "./components";
import { SupplierTenderDetailTabs } from "./tabs/SupplierTenderDetailTabs";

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
      {/* Alerts section */}
      <div className="space-y-4 bg-white">
        <UnqualifiedAlert tenderResponse={tenderResponse} />
        <SupplierCancelReason tender={tenderData} />
      </div>

      {/* Header */}
      <Section className="border-b" gap={false} sticky top="top-16">
        <SupplierMainHeader
          tender={tenderData}
          tenderResponse={tenderResponse}
        />
      </Section>
      {/* Tabs */}
      <Section fullWidth gap={false}>
        <SupplierTenderDetailTabs
          tender={tenderData}
          tenderResponse={tenderResponse}
        />
      </Section>
    </div>
  );
};

export { SupplierTenderDetailPage as Component };
