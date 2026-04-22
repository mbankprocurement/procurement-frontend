import { useCallback, useMemo } from "react";
import { Form, Input, Select } from "antd";

import { CountBadge, FormModal } from "@/modules/common/components";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { commonaltyMapObject } from "@/modules/companies/components/registration/constants";

import { DecisionSelector } from "../common";

/**
 * ForfeitModal Component
 * Modal for bulk not-awarding multiple proposals
 *
 * @param {Object} props
 * @param {Array} props.proposals - Array of proposals to forfeit
 * @param {Function} props.onSubmit - Callback when form is submitted
 * @param {Function} props.onCancel - Callback to close modal
 */
export default function ForfeitModal({ proposals, onSubmit, onCancel }) {
  const [form] = Form.useForm();

  // Build modal title from supplier names
  const modalTitle = "Шийдвэр гаргах";

  // Build select options for displaying selected suppliers
  const selectOptions = proposals.map(({ _id, supplier }) => ({
    label: `${supplier.basicInfo.name} ${
      commonaltyMapObject[supplier.basicInfo.commonaltyKind]
    } `,
    value: _id,
  }));

  const handleOk = useCallback(() => {
    form.submit();
  }, [form]);

  const handleCancel = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  const modalProps = useMemo(
    () => ({
      open: true,
      modalTitle,
      onOk: handleOk,
      onCancel: handleCancel,
      okText: "Илгээх",
    }),
    [modalTitle, handleCancel, handleOk],
  );

  return (
    <FormModal {...modalProps}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        initialValues={{
          decision: RESPONSE_STATES.NOT_AWARDED,
          responseIds: proposals.map(({ _id }) => _id),
        }}
      >
        {/* Selected suppliers (readonly) */}
        <Form.Item
          label={
            <div className="flex items-center gap-1">
              <span>Нийлүүлэгч</span>
              <CountBadge count={proposals?.length} />
            </div>
          }
          name="responseIds"
          required
        >
          <Select mode="tags" disabled options={selectOptions} />
        </Form.Item>

        {/* Decision selector (only not-awarded available) */}
        <Form.Item
          label="Шийдвэр"
          name="decision"
          rules={[{ required: true, message: "Шийдвэрийг сонгоно уу" }]}
        >
          <DecisionSelector
            value={RESPONSE_STATES.NOT_AWARDED}
            disableAwarded={true}
          />
        </Form.Item>

        {/* Reason for not awarding */}
        <Form.Item
          label="Тайлбар"
          name={["internalFields", "notAwardedReason"]}
        >
          <Input.TextArea placeholder="Энд бичих" showCount maxLength={200} />
        </Form.Item>
      </Form>
    </FormModal>
  );
}
