import { Button, Modal, message } from "antd";
import { isEqual } from "lodash";

export default function FormModal(props) {
  return (
    <Modal
      title={<Title {...props} />}
      modalRender={(dom) => <ModalContainer dom={dom} />}
      classNames={modalStyle}
      footer={<Footer {...props} />}
      width={800}
      styles={{
        root: {
          top: 88,
          maxHeight: "calc(100vh - 313px)",
        },
        body: {
          padding: 0,
          overflow: "auto",
          maxHeight: "calc(100vh - 313px)",
        },
      }}
      {...props}
    >
      {props.children}
    </Modal>
  );
}

const Footer = ({ onCancel, form, onOk, okText, data, submitLoading }) => {
  const onSubmit = async () => {
    try {
      const currentValues = form.getFieldsValue(true);
      if (isEqual(data, currentValues)) {
        return onCancel();
      }

      await form?.validateFields();
      form?.submit();
      message.success("Амжилттай хадгаллаа");
      onOk();
    } catch (error) {
      const errors = form
        .getFieldsError()
        .filter((field) => field.errors.length > 0);
      const firstErrorFieldName = errors[0]?.name;
      form?.scrollToField(firstErrorFieldName, {
        block: "center",
      });
    }
  };

  return (
    <div className="flex items-center justify-end gap-2.5 border-t px-4 py-2 ">
      <Button onClick={onCancel}>Буцах</Button>
      <Button type="primary" onClick={onSubmit} loading={submitLoading}>
        {okText ? okText : "Хадгалах"}
      </Button>
    </div>
  );
};

const Title = ({ modalTitle }) => {
  return (
    <div className="sticky top-[20px] w-full border-b">
      <div className="px-4 py-3.5">{modalTitle}</div>
    </div>
  );
};

const ModalContainer = ({ dom }) => {
  return (
    <div className="flex flex-1 flex-col">
      <div className="min-w-fit rounded-xl bg-white/35 p-1 backdrop-blur-md">
        <div className="rounded-xl border border-[#E8E8E8] bg-white">{dom}</div>
      </div>
    </div>
  );
};

const modalStyle = {
  body: "p-4 overflow-auto",
  content: "p-0",
  header: "m-0",
  footer: "m-0 rounded-b-lg rounded-t-none bg-[#F5F5F5] border-[#E8E8E8]",
  wrapper: "fixed overflow-hidden",
};
