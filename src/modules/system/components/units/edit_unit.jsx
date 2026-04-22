import { Form, App } from "antd";
import { useCallback, useMemo } from "react";

import { FormModal } from "../../../common/components";
import { useEditUnit } from "../../hooks/use_units";
import { ModalTabs } from "../modal_tabs";
import { UnitForm } from "./unit_form";

export default function EditUnit({ open, setOpen, unitData }) {
  const [form] = Form.useForm();
  const { editUnit, loading } = useEditUnit();
  const { message } = App.useApp();

  const onFinish = useCallback(
    (formValues) => {
      editUnit({
        variables: {
          unitId: unitData._id,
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
    [editUnit, message, setOpen, unitData?._id],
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
      modalTitle: "Хэмжих нэгж засах",
      okText: "Хадгалах",
      onOk,
      onCancel,
      submitLoading: loading,
    }),
    [loading, onCancel, onOk, open],
  );

  return (
    <FormModal {...modalProps}>
      <Form
        key={unitData._id}
        form={form}
        layout="vertical"
        initialValues={unitData}
        onFinish={onFinish}
      >
        <ModalTabs formComponent={UnitForm} formData={unitData} />
      </Form>
    </FormModal>
  );
}
