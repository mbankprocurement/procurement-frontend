import { useNavigate } from "react-router-dom";

import { BackButton, StickyContainer } from "@common/components";

export function TenderFormHeader({ title }) {
  const navigate = useNavigate();

  return (
    <header>
      <StickyContainer classNames="top-16 bg-white z-10" scrollThreshold={24}>
        <div className="border-b-[0.5px] border-[#E8E8E8] bg-white px-[50px] py-4">
          <div className="flex items-center justify-between gap-10">
            <div className="flex items-center gap-6">
              <BackButton onClick={() => navigate(-1)} />
              <h4 className="m-0 text-base font-semibold text-pretty text-[#2A2A2A]">
                {title}
              </h4>
            </div>
          </div>
        </div>
      </StickyContainer>
    </header>
  );
}
