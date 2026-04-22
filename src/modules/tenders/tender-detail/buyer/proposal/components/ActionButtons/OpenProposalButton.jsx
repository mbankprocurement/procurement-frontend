import { Button } from "antd";

import { DoorOpenIcon } from "@/assets/icons";
import { useOpenProposal } from "../../hooks";

export default function OpenProposalButton({ tenderData }) {
  const { openProposal, loading } = useOpenProposal();

  const isClosed = tenderData.status === "closed";

  return (
    <Button
      icon={<DoorOpenIcon className="flex items-center" />}
      disabled={!isClosed}
      loading={loading}
      onClick={openProposal}
    >
      Санал нээх
    </Button>
  );
}
