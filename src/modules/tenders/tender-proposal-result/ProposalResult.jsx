import { Result, Button } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { formattedDateTime } from "@common/utils";

const SubTitle = ({ closeDate }) => {
  return (
    <div className="flex flex-col gap-4">
      <div>
        Захиалагч компани нь ирсэн үнийн санал, мэдээллийг{" "}
        {formattedDateTime(closeDate)} цагаас өмнө нээх, задруулах боломжгүй ба
        ирсэн бүх үнийн саналыг зөвхөн зар хаасны дараа нээж үзэх боломжтой.
      </div>
      <div>
        Бид илгээсэн үнийн саналыг үнэ болон теникийн хосолмол үнэлгээний аргаар
        үнэлж, хариу илгээх болно.
      </div>
    </div>
  );
};

export default function ProposalResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;

  if (!state) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа
      </p>
    );
  }

  const { closeDate, tenderId, tab = 4 } = state;

  return (
    <Result
      className="mx-[160px] h-[calc(100vh-64px)]"
      status="success"
      title="Амжилттай илгээгдлээ!"
      subTitle={<SubTitle closeDate={closeDate} />}
      extra={[
        <Button
          type="primary"
          key="console"
          onClick={() => navigate(`/supplier-tenders/${tenderId}?tab=${tab}`)}
        >
          Дуусгах
        </Button>,
      ]}
    />
  );
}
