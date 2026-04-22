import { Button } from "antd";
import { DoorOpenIcon } from "@/assets/icons";
import { useOpenInvitationProposals } from "../../hooks";

/**
 * Button to open reproposal submissions
 * Disabled if the end date has not passed yet
 */
export const OpenTenderInvitationButton = ({ tenderInvitation = {} }) => {
  const { openInvitationProposals, loading } = useOpenInvitationProposals();

  const isClosed = tenderInvitation.status === "closed";

  return (
    <Button
      disabled={!isClosed}
      icon={<DoorOpenIcon className="flex items-center" />}
      onClick={openInvitationProposals}
      loading={loading}
    >
      Санал нээх
    </Button>
  );
};
