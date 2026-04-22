import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@phosphor-icons/react";

export default function CreateTemplateButton() {
  return (
    <Link to="/tenders/template/new">
      <Button variant="outline" className="text-foreground">
        <PlusIcon data-icon="inline-start" />
        Загвар
      </Button>
    </Link>
  );
}
