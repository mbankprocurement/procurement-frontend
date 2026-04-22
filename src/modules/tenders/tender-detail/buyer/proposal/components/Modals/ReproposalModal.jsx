import { useState } from "react";
import { Form, Select } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import {
  ConfirmationModal,
  CountBadge,
  FormModal,
} from "@/modules/common/components";
import { InfoCircle } from "@/assets/icons";
import { getCommonaltyKindLabel } from "@/modules/companies/utils";

const ALERT_TEXT =
  "Дараах нийлүүлэгчид шалгараагүй хариу системээс илгээгдэж засах боломжгүй тул та мэдээллээ дахин шалгана уу.";

const AlertBox = () => (
  <div className="rounded-lg border border-[#92BAF6] bg-[#E6EFFD] p-4 text-sm text-[#015EEA]">
    <div className="flex items-center gap-4">
      <div className="flex items-center rounded-lg bg-[#C2D8FA] p-1.5">
        <InfoCircle className="h-6 w-6" />
      </div>
      {ALERT_TEXT}
    </div>
  </div>
);

const getSupplierOptions = (suppliers) => {
  if (!suppliers?.length) return [];
  suppliers.sort((a, b) => a.basicInfo.name.localeCompare(b.basicInfo.name));

  return (
    suppliers?.map((s) => {
      const { _id, basicInfo } = s;
      const { name, commonaltyKind } = basicInfo;
      const label = `${name} ${getCommonaltyKindLabel(commonaltyKind)}`;

      return {
        value: _id,
        label,
      };
    }) || []
  );
};

const SupplierSelect = (props) => (
  <Select mode="multiple" placeholder="Сонгох" {...props} />
);

export default function ReproposalModal({ open, onCancel, proposals }) {
  const { id: tenderId } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [showConfirmation, setShowConfirmation] = useState(false);

  const suppliers = proposals?.map(({ supplier }) => supplier) || [];
  const selectedIds = Form.useWatch("shortlistedSuppliers", form);

  const notSelectedSuppliers = suppliers.filter(
    (s) => !selectedIds?.includes(s._id),
  );
  const notSelectedOptions = getSupplierOptions(notSelectedSuppliers);

  const handleSubmit = () => setShowConfirmation(true);
  const handleConfirm = () =>
    navigate(`/tenders/publish-reproposal/${tenderId}`, {
      state: {
        shortListedSuppliers: selectedIds,
      },
    });
  const handleClose = () => {
    setShowConfirmation(false);
    onCancel?.();
  };

  return (
    <>
      <FormModal
        open={open}
        modalTitle="Дахин санал авах"
        okText="Үргэлжлүүлэх"
        onOk={() => form.submit()}
        onCancel={handleClose}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label={
              <div className="flex items-center gap-1">
                <span>Дахин санал авах нийлүүлэгч</span>
                <CountBadge count={selectedIds?.length || 0} />
              </div>
            }
            name="shortlistedSuppliers"
            rules={[{ required: true, message: "Нийлүүлэгч сонгоно уу" }]}
          >
            <SupplierSelect options={getSupplierOptions(suppliers)} />
          </Form.Item>

          <Form.Item
            label={
              <div className="flex items-center gap-1">
                <span>Шалгараагүй хариу илгээх нийлүүлэгч</span>
                <CountBadge count={notSelectedSuppliers.length} />
              </div>
            }
            name="rejectedSuppliers"
          >
            <div className="flex flex-col gap-2">
              <AlertBox />
              <Select
                disabled
                mode="multiple"
                options={notSelectedOptions}
                value={notSelectedOptions.map((o) => o.value)}
              />
            </div>
          </Form.Item>
        </Form>
      </FormModal>

      <ConfirmationModal
        open={showConfirmation}
        onCancel={() => setShowConfirmation(false)}
        onOk={handleConfirm}
      />
    </>
  );
}
