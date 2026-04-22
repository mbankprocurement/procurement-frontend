import { Link, useParams } from "react-router-dom";
import { Button } from "antd";
import { EditIconLinear } from "@/assets/icons";

export const EditTenderInvitationButton = ({ tenderInvitation }) => {
  const disabled = tenderInvitation.status === "closed";
  const tenderId = useParams().id;

  return (
    <Link to={`/tenders/edit-reproposal/${tenderId}`}>
      <Button icon={<EditIconLinear />} disabled={disabled}>
        Засах
      </Button>
    </Link>
  );
};
