import { Form, App } from "antd";
import { useCallback, useMemo } from "react";

import { FormModal } from "../../../common/components";
import { useCreateLocation } from "../../hooks/locations/use_mutations";
import { LocationForm } from "./location_form";

export default function CreateLocation({ open, setOpen }) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const { createLocation, loading } = useCreateLocation();

  const onFinish = useCallback(
    (formValues) => {
      createLocation({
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
    [createLocation, message, setOpen],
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
      modalTitle: "Байршил нэмэх",
      okText: "Нэмэх",
      onOk,
      onCancel,
      submitLoading: loading,
    }),
    [loading, onCancel, onOk, open],
  );

  return (
    <FormModal {...modalProps}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <LocationForm />
      </Form>
    </FormModal>
  );
}
