import { Button, App } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import { TENDER_STATUS } from "@/modules/tenders/shared/constants";
import { useAwardTender } from "../../../proposal/hooks";

export function AwardTenderButton({ tenderData }) {
  const { message } = App.useApp();
  const { awardTender, loading } = useAwardTender();
  const tenderId = useParams().id;
  const navigate = useNavigate();

  const handleAward = () => {
    awardTender({
      variables: {
        tenderId,
      },
      onCompleted: () => {
        message.success("Зар амжилттай хаагдлаа");
        navigate("/tenders?status=awarded");
      },
      onError: () => {
        message.error("Алдаа гарлаа");
      },
    });
  };

  const isDisabled =
    tenderData.status === TENDER_STATUS.AWARDED ||
    tenderData.status === TENDER_STATUS.CANCELED;

  return (
    <Button disabled={isDisabled} loading={loading} onClick={handleAward}>
      Худалдан авалтыг хаах
    </Button>
  );
}
