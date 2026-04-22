import { RadioButtons } from "./RadioButtons";
import { SearchByCateggory } from "./SearchByCategory";
import { Search } from "../../../common/components";

import { StickyContainer } from "../registration/components/StickyContainer";
import { Container } from "@/components/ui/container";

export default function CompaniesListHeader() {
  return (
    <StickyContainer classNames="top-16 z-10" scrollThreshold={24}>
      <div className="border-b-[0.5px] border-b-[#E8E8E8] py-4">
        <Container>
          <CompaniesListTitle />
          <div className="mt-4 flex justify-between">
            <RadioButtons />
            <div className="flex gap-2">
              <div className="max-h-[300px] min-h-8 max-w-[250px] min-w-[250px] overflow-y-scroll">
                <SearchByCateggory />
              </div>
              <Search
                placeholder="Нэр, Регистрээр хайх"
                searchComponent="company"
              />
            </div>
          </div>
        </Container>
      </div>
    </StickyContainer>
  );
}

const CompaniesListTitle = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-base font-semibold text-[#2a2a2a]">Нийлүүлэгч</span>
    </div>
  );
};
