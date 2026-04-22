import { useNavigate } from "react-router-dom";
import { BackButton } from "@common/components";
import TenderStatusTag from "@/modules/tenders/shared/components/TenderStatusTag";
import SupplierActions from "./SupplierActions";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";

export default function SupplierMainHeader({ tender, tenderResponse }) {
  const navigate = useNavigate();

  const { _id, number, tenderName, status } = tender || {};

  const closed = [
    RESPONSE_STATES.NOT_SEND_PROPOSAL,
    RESPONSE_STATES.NOT_SEND_REPROPOSAL,
    RESPONSE_STATES.NOT_AWARDED,
  ].includes(tenderResponse?.state);

  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-4">
        <BackButton onClick={() => navigate(-1)} />
        <h4 className="m-0 text-base font-semibold">
          {number} {tenderName}
        </h4>
        <TenderStatusTag status={closed ? "awarded" : status} />
      </div>

      <SupplierActions
        tenderId={_id}
        tenderResponseState={tenderResponse?.state}
      />
    </div>
  );
}
