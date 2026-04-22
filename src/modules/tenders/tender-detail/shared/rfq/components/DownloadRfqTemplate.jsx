import { Button } from "antd";
import { ExcelIcon } from "@assets/icons";

export default function DownloadRfqTemplate({
  rfqType,
  tenderId,
  reproposalId,
}) {
  const { VITE_FULL_API_URL } = import.meta.env;

  const params = new URLSearchParams({
    rfqType: rfqType ?? "",
    tenderId: tenderId ?? "",
    reproposalId: reproposalId ?? "",
  });

  const templateUrl = `${VITE_FULL_API_URL}/download-template-file?${params}`;

  return (
    <Button
      className="font-medium"
      icon={<ExcelIcon className="flex items-center" />}
      onClick={() => {
        window.open(templateUrl);
      }}
    >
      Template
    </Button>
  );
}
