import { useParams } from "react-router-dom";
import { App, Form, Input } from "antd";
import FormModal from "./FormModal";
import { useEmailChangeMutation } from "../../../hooks/useChangeCompanyEmail";

export default function UpdateEmail({ open, setOpen, newEmail }) {
  const initialValues = {
    newEmail,
  };

  const companyId = useParams().id;

  const { mutate, loading } = useEmailChangeMutation();
  const { message } = App.useApp();

  const [form] = Form.useForm();

  const onCancel = () => {
    setOpen(false);
  };
  const onOk = () => {
    setOpen(false);
  };

  const onFinish = (values) => {
    mutate({
      newEmail: values.newEmail,
      companyId,
      onError(error) {
        message.error(error.message);
      },
    });
  };

  return (
    <FormModal
      open={open}
      onCancel={onCancel}
      onOk={onOk}
      form={form}
      modalTitle={"Имэйл хаяг солих"}
      submitLoading={loading}
    >
      <Form
        layout="vertical"
        initialValues={initialValues}
        form={form}
        name="updateEmailForm"
        onFinish={onFinish}
      >
        <Form.Item
          name="newEmail"
          label="Имэйл хаяг"
          rules={[
            {
              type: "email",
              message: "Буруу имэйл хаяг!",
            },
            {
              required: true,
              message: "Имэйл хаягаа оруулна уу!!",
            },
          ]}
          hasFeedback
        >
          <Input />
        </Form.Item>
      </Form>
    </FormModal>
  );
}
