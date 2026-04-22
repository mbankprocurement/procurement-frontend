import { useMemo } from "react";
import { InfoBox } from "@common/components";
import { RESPONSE_STATES } from "@modules/tenders/shared/constants";
import { INFO_MESSAGES, isTenderClosed } from "../constants";

/**
 * InfoBox component showing status-appropriate message
 */
export default function ProposalInfoBox({ tenderStatus, responseState }) {
  const { messageText, type } = useMemo(() => {
    if (!isTenderClosed(tenderStatus)) {
      return { messageText: INFO_MESSAGES.DEFAULT, type: null };
    }

    const msg =
      responseState === RESPONSE_STATES.NOT_SEND_PROPOSAL
        ? INFO_MESSAGES.NOT_SENT
        : INFO_MESSAGES.CLOSED;

    return { messageText: msg, type: "warning" };
  }, [tenderStatus, responseState]);

  return <InfoBox message={messageText} type={type} />;
}
