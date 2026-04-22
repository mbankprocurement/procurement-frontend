import { Header } from "./Header";
import TendersTable from "./tenders-table/TendersTable";
import { Container } from "@/components/ui/container";

function BuyerTenderListPage() {
  return (
    <Container>
      <Header />
      <TendersTable />
    </Container>
  );
}

export { BuyerTenderListPage as Component };
