import { Section } from "@/modules/layout/shared/Section";
import { Header } from "./Header";
import TendersTable from "./tenders-table/TendersTable";

function BuyerTenderListPage() {
  return (
    <div className="bg-white">
      <Section className="border-b">
        <Header />
      </Section>

      <Section className="min-h-screen">
        <TendersTable />
      </Section>
    </div>
  );
}

export { BuyerTenderListPage as Component };
