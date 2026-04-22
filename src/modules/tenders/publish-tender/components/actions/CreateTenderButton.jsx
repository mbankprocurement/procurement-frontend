import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@phosphor-icons/react";

export default function CreateTenderButton() {
  return (
    <Link to="/tenders/publish/new">
      <Button>
        <PlusIcon data-icon="inline-start" /> Шинэ зар
      </Button>
    </Link>
  );
}
