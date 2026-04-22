import { useCallback, useMemo } from "react";
import { Button, Form, Radio, Input, Select } from "antd";
import { CheckCircleIcon, TimesCircleIcon } from "@/assets/icons";
import { FormModal } from "@/modules/common/components";
import { RESPONSE_STATES } from "@/modules/tenders/shared/constants";
import { getCommonaltyKindLabel } from "@/modules/companies/utils";

/**
 * Modal for marking multiple proposals as not awarded (forfeit)
 */
export const ForfeitModal = ({ proposals, onSubmit, onCancel }) => {
  const modalTitle = "Шийдвэр гаргах";

  const selectOptions = proposals.map(({ _id, supplier }) => {
    const commanltyKind = getCommonaltyKindLabel(
      supplier.basicInfo.commonaltyKind,
    );
    const label = `${supplier.basicInfo.name} (${commanltyKind})`;

    return {
      label,
      value: _id,
    };
  });

  const [form] = Form.useForm();

  const onOk = useCallback(() => {
    form.submit();
  }, [form]);

  const modalProps = useMemo(
    () => ({
      open: true,
      onCancel,
      okText: "Илгээх",
      modalTitle,
      onOk,
    }),
    [onCancel, modalTitle, onOk],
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
        <Form.Item label="Нийлүүлэгч" name="responseIds" required>
          <Select mode="tags" disabled options={selectOptions} />
        </Form.Item>

        <Form.Item
          label="Шийдвэр"
          name="decision"
          rules={[{ required: true, message: "Шийдвэрийг сонгоно уу" }]}
        >
          <div className="flex gap-3">
            <Button
              className="flex flex-1 justify-between rounded-lg border px-3 py-1.5"
              disabled
            >
              <div className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>Шалгарсан</span>
              </div>
              <Radio checked={false} disabled />
            </Button>

            <Button className="flex flex-1 justify-between rounded-lg border px-3 py-1.5">
              <div className="flex items-center gap-2">
                <TimesCircleIcon className="h-5 w-5 text-[#F5222D]" />
                <span>Шалгараагүй</span>
              </div>
              <Radio checked={true} />
            </Button>
          </div>
        </Form.Item>

        <Form.Item
          label="Тайлбар"
          name={["internalFields", "notAwardedReason"]}
        >
          <Input.TextArea placeholder="Энд бичих" showCount maxLength={200} />
        </Form.Item>
      </Form>
    </FormModal>
  );
};
