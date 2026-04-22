import { useCallback, useMemo } from "react";
import { Form, Button, Input, Select } from "antd";

import { FormModal, FileUpload } from "@common/components";
import { Upload } from "@/assets/icons";
import { commonaltyMapObject } from "@/modules/companies/components/registration/constants";
import {
  CURRENCY_OPTIONS,
  RESPONSE_STATES,
} from "@/modules/tenders/shared/constants";

import { InputNumber, DecisionSelector } from "../common";

/**
 * AwardHandleModal Component
 * Modal for making award decisions on a single proposal
 *
 * @param {Object} props
 * @param {Object} props.proposal - The proposal being evaluated
 * @param {Function} props.onSubmit - Callback when form is submitted
 * @param {Function} props.onCancel - Callback to close modal
 */
export default function AwardHandleModal({ proposal, onSubmit, onCancel }) {
  const { supplier } = proposal;
  const [form] = Form.useForm();

  const handleOk = useCallback(() => {
    form.submit();
  }, [form]);

  const handleCancel = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  // Modal title from supplier info
  const modalTitle = `${supplier.basicInfo.name} ${
    commonaltyMapObject[supplier.basicInfo.commonaltyKind] || ""
  }`;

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

  // Watch decision field to show conditional form sections
  const decision = Form.useWatch("decision", form);
  const isAwarded = decision === RESPONSE_STATES.AWARDED;
  const isNotAwarded = decision === RESPONSE_STATES.NOT_AWARDED;

  return (
    <FormModal {...modalProps}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        initialValues={{
          internalFields: {
            currency: "mnt",
          },
        }}
      >
        {/* Decision selector */}
        <Form.Item
          label="Шийдвэр"
          name="decision"
          rules={[{ required: true, message: "Шийдвэрийг сонгоно уу" }]}
        >
          <DecisionSelector
            value={decision}
            onChange={(val) => form.setFieldsValue({ decision: val })}
          />
        </Form.Item>

        {/* Awarded section - amount and attachment */}
        {isAwarded && (
          <>
            <div className="flex gap-4">
              <Form.Item
                label="Шалгарсан дүн /Дотоод хэрэгцээнд/"
                name={["internalFields", "awardedAmount"]}
                className="w-full"
                rules={[{ required: true, message: "Дүн оруулна уу" }]}
              >
                <InputNumber placeholder="0" />
              </Form.Item>

              <Form.Item
                label="Валют"
                name={["internalFields", "currency"]}
                className="w-full"
                rules={[{ required: true, message: "Валют сонгоно уу" }]}
              >
                <Select className="w-full" options={CURRENCY_OPTIONS} />
              </Form.Item>
            </div>

            <Form.Item
              label="Хавсралт"
              name={["internalFields", "attachment"]}
              getValueFromEvent={(fileList) => {
                return fileList.map(({ name, response }) => ({
                  name,
                  url: response,
                }));
              }}
            >
              <FileUpload>
                <Button icon={<Upload className="flex h-4 w-4 items-center" />}>
                  Upload
                </Button>
              </FileUpload>
            </Form.Item>
          </>
        )}

        {/* Not awarded section - reason */}
        {isNotAwarded && (
          <Form.Item
            label="Нийлүүлэгчид илгээх тайлбар"
            name={["internalFields", "notAwardedReason"]}
          >
            <Input.TextArea placeholder="Энд бичих" showCount maxLength={200} />
          </Form.Item>
        )}
      </Form>
    </FormModal>
  );
}
