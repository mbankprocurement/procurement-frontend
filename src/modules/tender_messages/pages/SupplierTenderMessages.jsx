import { Space } from "antd";
import SupplierCreateMessage from "../components/suppliers/SupplierCreateMessage";
import SupplierAllMessages from "../components/suppliers/SupplierAllMessages";

export default function SupplierTenderMessages({ tenderData }) {
  return (
    <Space size={24} direction="vertical" className="w-full">
      <SupplierCreateMessage tenderData={tenderData} />
      <SupplierAllMessages />
    </Space>
  );
}
