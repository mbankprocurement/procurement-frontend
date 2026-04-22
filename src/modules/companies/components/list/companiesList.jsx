import { CompaniesTable } from "./CompaniesTable";
import CompaniesListHeader from "./ListHeader";

export const Component = () => {
  return (
    <div className="bg-white">
      <CompaniesListHeader />
      <div className="px-[50px] py-4">
        <CompaniesTable />
      </div>
    </div>
  );
};
