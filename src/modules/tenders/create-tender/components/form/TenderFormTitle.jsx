import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TypographyText } from "@/components/typography";

import { ArrowLeftIcon } from "@phosphor-icons/react";

export default function TenderFormTitle() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="icon" onClick={() => navigate(-1)}>
        <ArrowLeftIcon />
      </Button>
      <TypographyText as="h4" size="base" weight="semibold">
        Зар нийтлэх
      </TypographyText>
    </div>
  );
}
