import { Steps } from "antd";

export default function FormStep({ step }) {
  return (
    <Steps
      direction="vertical"
      current={step}
      items={[
        {
          title: "Үндсэн мэдээлэл",
          description: "Хувийн мэдээлэл, холбоо барих, хаяг",
        },
        {
          title: "Үйл ажиллагааны мэдээлэл",
          description: "Ангилал, эхэлсэн он, дэлгэрэнгүй",
        },
      ]}
    />
  );
}
