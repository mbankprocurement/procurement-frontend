import { Container } from "@/components/ui/container";
import { CompaniesTable } from "./CompaniesTable";
import CompaniesListHeader from "./ListHeader";

export const Component = () => {
  return (
    <div className="mb-6 flex flex-col gap-6">
      <CompaniesListHeader />
      <Container>
        <CompaniesTable />
      </Container>
    </div>
  );
};
