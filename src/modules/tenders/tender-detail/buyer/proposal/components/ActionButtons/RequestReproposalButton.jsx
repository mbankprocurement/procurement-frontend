import { Button } from "antd";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { useState } from "react";
import { ReproposalModal } from "../Modals";

export default function RequestReproposalButton({ proposals }) {
  const [open, setOpen] = useState(false);

  const hasAwardedProposal = proposals?.find(
    (proposal) => proposal.state === RESPONSE_STATES.AWARDED,
  );

  return (
    <>
      <Button disabled={hasAwardedProposal} onClick={() => setOpen(true)}>
        Дахин санал авах
      </Button>
      <ReproposalModal
        open={open}
        onCancel={() => setOpen(false)}
        proposals={proposals}
      />
    </>
  );
}
