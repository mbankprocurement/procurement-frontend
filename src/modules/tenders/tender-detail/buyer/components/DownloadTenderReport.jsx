import { Button, App } from "antd";
import { useLazyQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

// Reuse existing query
import { queries } from "../graphql";

export default function DownloadTenderReport() {
  const { message } = App.useApp();
  const { id } = useParams();

  const [fetchReport, { loading }] = useLazyQuery(
    queries.TENDER_DETAIL_REPORT,
    {
      variables: { tenderId: id },
      onCompleted: (data) => {
        const url = data?.exportTenderDetailReport;
        if (url) {
          window.open(url, "_blank");
        }
      },
      fetchPolicy: "network-only",
      onError: (error) => {
        message.error(error.message || "Тайлан татахад алдаа гарлаа");
      },
    },
  );

  return (
    <Button loading={loading} onClick={() => fetchReport()}>
      Тайлан татах
    </Button>
  );
}
