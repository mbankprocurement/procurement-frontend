import { Form, Modal, Button, Input } from "antd";
import { useEffect, useState } from "react";

const MODAL_CLASS_NAMES = {
  header: "py-3 px-4 m-0",
  footer: "py-2 px-4 mx-0 my-2 bg-[#F5F5F5] rounded-lg",
  content: "p-0",
  body: "border-t-[0.5px] border-[#E8E8E8] p-4",
};

const SubmitButton = ({ form, children, onClick }) => {
  const [submittable, setSubmittable] = useState(false);

  const values = Form.useWatch([], form);
  useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => setSubmittable(true))
      .catch(() => setSubmittable(false));
  }, [form, values]);

  return (
    <Button type="primary" onClick={onClick} disabled={!submittable}>
      {children}
    </Button>
  );
};

export default function CancelModal({ open, onCancel, onOk }) {
  const [form] = Form.useForm();

  const handleClose = () => {
    form.resetFields();
    onCancel();
  };

  const handleSubmit = () => {
    onOk(form.getFieldsValue(true));
    form.resetFields();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      classNames={MODAL_CLASS_NAMES}
      title="Зар цуцлах"
      footer={[
        <Button key="cancel" onClick={handleClose}>
          Буцах
        </Button>,
        <SubmitButton key="submit" form={form} onClick={handleSubmit}>
          Илгээх
        </SubmitButton>,
      ]}
    >
      <Form layout="vertical" form={form} name="CancelForm" autoComplete="off">
        <Form.Item
          name="cancelReason"
          label={
            <span className="text-[#11111199]">
              Нийлүүлэгчид илгээх тайлбар
            </span>
          }
          rules={[
            {
              required: true,
              message: "Нийлүүлэгчид илгээх тайлбарыг заавал оруулна уу!",
            },
          ]}
        >
          <Input.TextArea showCount maxLength={200} />
        </Form.Item>
        <Form.Item
          name="innerCancelReason"
          label={
            <span className="text-[#11111199]">
              Шалтгаан (Дотоодын тэмдэглэл)
            </span>
          }
        >
          <Input.TextArea showCount maxLength={200} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
