import { useParams } from "react-router-dom";
import { queries } from "../../graphql";
import { useLazyQuery } from "@apollo/client";
import { App } from "antd";

export const useTenderDetailReport = () => {
  const { message } = App.useApp();

  const tenderId = useParams().id;
  const [downloadReport, { loading, error }] = useLazyQuery(
    queries.TENDER_DETAIL_REPORT,
    {
      variables: {
        tenderId,
      },
      fetchPolicy: "network-only",
      onCompleted({ exportTenderDetailReport }) {
        message.success("Амжилттай");
        window.open(exportTenderDetailReport, "_self");
      },
      onError(error) {
        console.error("Download Failed:", error);
        message.error(error.message);
      },
    },
  );

  return {
    downloadReport,
    loading,
    error,
  };
};
