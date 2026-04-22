import { Skeleton } from "antd";
import { useParams } from "react-router-dom";
import { InfoCircle } from "../../../../../assets/icons";
import { useCheckCompanyEmail } from "../../../hooks/useCheckCompanyEmail";

const BuyerChangedEmail = () => {
  const { updatedEmail, loading } = useCheckCompanyEmail(useParams().id);

  if (loading) {
    return <Skeleton />;
  }

  if (!updatedEmail) {
    return null;
  }

  return (
    <div className="py-6">
      <div className="rounded-md border-l-[6px] border-secondary-blue bg-[#E6EFFD] px-3 py-[5px]">
        <div className="flex items-center gap-2">
          <InfoCircle className="h-5 w-5 text-secondary-blue" />
          <div className="text-pretty">
            Нийлүүлэгчийн{" "}
            <span className="font-bold text-[#111111]">{updatedEmail}</span>{" "}
            хаягт баталгаажуулах линк илгээлээ. Нийлүүлэгч шинэ хаягаа
            баталгаажуулсны дараа имэйл солигдох болно.
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerChangedEmail;
