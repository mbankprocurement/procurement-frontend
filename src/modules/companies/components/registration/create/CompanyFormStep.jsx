import { Steps } from "antd";

export default function CompanyFormStep({ step, items }) {
  return <Steps direction="vertical" current={step} items={items} />;
}
