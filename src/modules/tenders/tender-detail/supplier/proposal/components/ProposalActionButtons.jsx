import { Button } from "antd";
import { EditIconLinear, Send } from "@/assets/icons";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

/**
 * Action buttons for proposal form
 */
export default function ProposalActionButtons({
  isEditing,
  isClosed,
  tenderResponseState,
  onEdit,
  onSubmit,
}) {
  const isAllowed = [
    RESPONSE_STATES.QUALIFIED,
    RESPONSE_STATES.SEND_PROPOSAL,
    RESPONSE_STATES.SHORTLISTED,
  ].includes(tenderResponseState);

  const showEditButton =
    isEditing ||
    tenderResponseState !== RESPONSE_STATES.QUALIFIED ||
    tenderResponseState !== RESPONSE_STATES.SHORTLISTED;

  const editDisabled = isClosed || !isAllowed;

  // Submit enabled if proposal not sent (QUALIFIED + not closed) OR isEditing
  const submitDisabled = !(
    (tenderResponseState === RESPONSE_STATES.QUALIFIED && !isClosed) ||
    isEditing ||
    tenderResponseState === RESPONSE_STATES.SHORTLISTED
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 flex items-center border-t border-[#E8E8E8] bg-white px-[50px] py-3">
      {showEditButton && (
        <Button
          onClick={onEdit}
          icon={<EditIconLinear className="flex h-4 w-4 items-center" />}
          disabled={editDisabled}
        >
          Засах
        </Button>
      )}

      <div className="ml-auto">
        <Button
          type="primary"
          onClick={onSubmit}
          icon={<Send className="flex h-4 w-4 items-center" />}
          disabled={submitDisabled}
        >
          Илгээх
        </Button>
      </div>
    </div>
  );
}
