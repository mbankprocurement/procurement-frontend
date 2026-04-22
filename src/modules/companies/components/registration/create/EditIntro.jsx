import { Card } from "antd";

import CompanyFormStep from "./CompanyFormStep";

const companySteps = [
  {
    title: "Үндсэн мэдээлэл",
    description: "Хувийн мэдээлэл, холбоо барих, хаяг",
  },
  {
    title: "Компанийн мэдээлэл",
    description: "Эцсийн өмчлөгч, улсын бүртгэлийн гэрчилгээ",
  },
  {
    title: "Үйл ажиллагааны мэдээлэл",
    description: "Ангилал, эхэлсэн он, дэлгэрэнгүй",
  },
];

const personSteps = [
  {
    title: "Үндсэн мэдээлэл",
    description: "Хувийн мэдээлэл, холбоо барих, хаяг",
  },
  {
    title: "Үйл ажиллагааны мэдээлэл",
    description: "Ангилал, эхэлсэн он, дэлгэрэнгүй",
  },
];

export default function EditIntro({ data, step }) {
  const {
    basicInfo: { name },
  } = data;

  const totalSteps = data.isSoleTrader ? 2 : 3;

  const stepItems = data.isSoleTrader ? personSteps : companySteps;

  return (
    <Card>
      <div className="text-base font-semibold text-[#111111]">
        Сайн уу? {name}
      </div>
      <div className="mt-3">
        <span className="text-sm text-[#838383]">
          Бүртгэлээ баталгаажуулхын тулд доорх {totalSteps} алхамд байрлах
          мэдээллүүдийг бөглөх шаардлагатай.
        </span>
      </div>
      <div className="mt-4">
        <CompanyFormStep step={step} items={stepItems} />
      </div>
    </Card>
  );
}
