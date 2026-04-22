import { SupplierListHeader, SupplierListTable } from "./components";
import { useSupplierTenders } from "./hooks";
import { Container } from "@/components/ui/container";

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
    <div className="mb-4">
      <Container className="sticky top-16 z-10 mb-4 border-b bg-white">
        <SupplierListHeader pagination={tendersQuery?.data?.pagination} />
      </Container>
      <Container>
        <SupplierListTable tendersQuery={tendersQuery} />
      </Container>
    </div>
  );
}

export { SupplierTenderList as Component };
