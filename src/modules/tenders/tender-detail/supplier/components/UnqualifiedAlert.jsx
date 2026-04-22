import { Alert } from "antd";
import { useSupplierTenderPermissions } from "../hooks";

export default function UnqualifiedAlert({ tenderResponse }) {
  const { isUnqualified } = useSupplierTenderPermissions(tenderResponse);

  if (!isUnqualified) {
    return null;
  }

  return (
    <div className="mb-5 bg-white px-[50px] py-4">
      <Alert
        message="Оролцох хүсэлт татгалзсан шалтгаан"
        description={tenderResponse.qualification?.unqualifiedReason}
        type="info"
        showIcon
      />
    </div>
  );
}
