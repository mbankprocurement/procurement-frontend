import { Button, App } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import { useAwardTender } from "../../hooks";

export default function AwardTenderButton() {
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

  return (
    <Button loading={loading} onClick={handleAward}>
      Худалдан авалтыг хаах
    </Button>
  );
}
