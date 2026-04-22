import { useMemo } from "react";
import dayjs from "dayjs";
import { InfoBox } from "@common/components";
import { INFO_MESSAGES } from "../constants";

/**
 * InfoBox component showing status-appropriate message
 */

export default function ReProposalInfoBox({ tenderInvitation }) {
  const isReproposalClosed = dayjs(tenderInvitation.period?.endDate).isBefore(
    new Date(),
  );

  const { messageText, type } = useMemo(() => {
    if (!isReproposalClosed) {
      return { messageText: INFO_MESSAGES.DEFAULT, type: null };
    }

    return { messageText: INFO_MESSAGES.CLOSED, type: "warning" };
  }, []);

  return <InfoBox message={messageText} type={type} />;
}
