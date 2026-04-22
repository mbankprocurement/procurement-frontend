import { Section } from "@/modules/layout/shared/Section";
import { SupplierListHeader, SupplierListTable } from "./components";
import { useSupplierTenders } from "./hooks";

function SupplierTenderList() {
  const tendersQuery = useSupplierTenders();

  if (tendersQuery.error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа
      </p>
    );
  }

  return (
    <div className="bg-white">
      <Section className="border-b" fullWidth>
        <SupplierListHeader pagination={tendersQuery?.data?.pagination} />
      </Section>
      <Section className="min-h-screen">
        <div className="mt-4">
          <SupplierListTable tendersQuery={tendersQuery} />
        </div>
      </Section>
    </div>
  );
}

export { SupplierTenderList as Component };
