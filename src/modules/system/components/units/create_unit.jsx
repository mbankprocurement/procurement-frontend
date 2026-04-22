import { Form, App } from "antd";
import { useCallback, useMemo } from "react";

import { useCreateUnit } from "../../hooks/use_units";
import { FormModal } from "../../../common/components";
import { UnitForm } from "./unit_form";

export default function CreateUnit({ open, setOpen }) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const { createUnit, loading } = useCreateUnit();

  const onFinish = useCallback(
    (formValues) => {
      createUnit({
        variables: {
          input: formValues,
        },
        onCompleted: () => {
          message.success("Амжилттай хадгаллаа");
          setOpen(false);
        },
        onError: (error) => {
          console.error("Edit location failed:", error);
          message.error("Алдаа гарлаа");
        },
      });
    },
    [createUnit, message, setOpen],
  );

  const onOk = useCallback(() => {
    form.submit();
  }, [form]);

  const onCancel = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const modalProps = useMemo(
    () => ({
      open,
      modalTitle: "Хэмжих нэгж нэмэх",
      okText: "Нэмэх",
      width: 510,
      onOk,
      onCancel,
      submitLoading: loading,
    }),
    [loading, onCancel, onOk, open],
  );

  return (
    <FormModal {...modalProps}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <UnitForm />
      </Form>
    </FormModal>
  );
}
