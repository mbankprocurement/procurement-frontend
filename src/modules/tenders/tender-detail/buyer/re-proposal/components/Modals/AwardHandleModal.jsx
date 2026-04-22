import { useCallback, useMemo } from "react";
import { Button, Form, Radio, Input, Select } from "antd";
import { CheckCircleIcon, TimesCircleIcon, Upload } from "@/assets/icons";
import { FormModal, FileUpload } from "@/modules/common/components";
import { CURRENCY_OPTIONS } from "@/modules/tenders/create-tender/constants";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { commonaltyMapObject } from "@/modules/companies/components/registration/constants";
import { InputNumber } from "../common/InputNumber";

/**
 * Modal for handling award/reject decision on a proposal
 */
export const AwardHandleModal = ({ proposal, onSubmit, onCancel }) => {
  const { supplier } = proposal;
  const [form] = Form.useForm();

  const onOk = useCallback(() => {
    form.submit();
  }, [form]);

  const modalTitle = `${supplier.basicInfo.name} ${commonaltyMapObject[supplier.basicInfo.commonaltyKind] || ""}`;

  const modalProps = useMemo(
    () => ({
      open: true,
      modalTitle,
      onOk,
      onCancel,
      okText: "Илгээх",
    }),
    [modalTitle, onCancel, onOk],
  );

  const decision = Form.useWatch("decision", form);

  const awardedValue = RESPONSE_STATES.AWARDED;
  const notAwardedValue = RESPONSE_STATES.NOT_AWARDED;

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
        <Form.Item
          label="Шийдвэр"
          name="decision"
          rules={[{ required: true, message: "Шийдвэрийг сонгоно уу" }]}
        >
          <div className="flex gap-3">
            <Button
              className="flex flex-1 justify-between rounded-lg border px-3 py-1.5"
              onClick={() => form.setFieldsValue({ decision: awardedValue })}
            >
              <div className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>Шалгарсан</span>
              </div>
              <Radio checked={decision === awardedValue} />
            </Button>

            <Button
              className="flex flex-1 justify-between rounded-lg border px-3 py-1.5"
              onClick={() => form.setFieldsValue({ decision: notAwardedValue })}
            >
              <div className="flex items-center gap-2">
                <TimesCircleIcon className="h-5 w-5 text-[#F5222D]" />
                <span>Шалгараагүй</span>
              </div>
              <Radio checked={decision === notAwardedValue} />
            </Button>
          </div>
        </Form.Item>

        {decision === awardedValue && (
          <>
            <div className="flex gap-4">
              <Form.Item
                label="Шалгарсан дүн /Дотоод хэрэгцээнд/"
                rules={[{ required: true }]}
                name={["internalFields", "awardedAmount"]}
                className="w-full"
              >
                <InputNumber />
              </Form.Item>
              <Form.Item
                label="Валют"
                className="w-full"
                rules={[{ required: true }]}
                name={["internalFields", "currency"]}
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

        {decision === notAwardedValue && (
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
};
