import { useNavigate } from "react-router-dom";
import { BackButton } from "@common/components";
import BuyerActions from "./BuyerActions";
import TenderStatusTag from "@/modules/tenders/shared/components/TenderStatusTag";

export default function BuyerMainHeader({ tender = {} }) {
  const navigate = useNavigate();

  const { tenderName, number, status } = tender;

  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-4">
        <BackButton onClick={() => navigate(-1)} />
        <h3>
          {number} - {tenderName}
        </h3>
      </div>

      <div className="flex items-center gap-2">
        <TenderStatusTag status={status} />
        <BuyerActions tender={tender} />
      </div>
    </div>
  );
}
