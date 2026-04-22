import { Button } from "antd";
import { Link } from "react-router-dom";
import { EditIconLinear } from "@assets/icons";
import DownloadTenderReport from "./DownloadTenderReport";
import CancelButton from "./CancelButton";

// Reuse permissions hook from existing detail folder
import { useTenderPermissions } from "../hooks";

export default function BuyerActions({ tender }) {
  const { canEdit, canCancel, canDownloadReport } =
    useTenderPermissions(tender);

  return (
    <div className="flex gap-4">
      {canEdit && (
        <Link to={`/tenders/edit/${tender._id}`}>
          <Button icon={<EditIconLinear />}>Засах</Button>
        </Link>
      )}

      {canDownloadReport && <DownloadTenderReport />}

      {canCancel && <CancelButton tender={tender} />}
    </div>
  );
}
