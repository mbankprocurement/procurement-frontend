import { CKEditor } from "@ckeditor/ckeditor5-react";
import Editor from "ckeditor5-custom-build";

import { Form, Button, Modal, App } from "antd";
import { useState, useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";

import { FileUpload } from "../../../common/components";
import { Upload as UploadIcon } from "../../../../assets/icons";
import { useSendToAllMessage } from "../../hooks/useDirectMessages";

const MODAL_CLASS_NAMES = {
  header: "py-3 px-4 m-0",
  footer: "py-2 px-4 mx-0 my-2 bg-[#F5F5F5] rounded-lg",
  content: "p-0",
  body: "border-t-[0.5px] border-[#E8E8E8] p-4",
};

const getSubjectFromHtml = (html) => {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  const text = (div.textContent || div.innerText || "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 100 ? text.slice(0, 100) : text;
};

export default function CreateAllMessageModal({ modalOpen, setModalOpen }) {
  const [form] = Form.useForm();
  const [uploading, setUploading] = useState(false);

  const handleClose = useCallback(() => {
    setModalOpen(false);
  }, [setModalOpen]);

  const { sendToAllMessage, loading: sendMessageLoading } =
    useSendToAllMessage();

  const { id: tenderId } = useParams();
  const { message } = App.useApp();

  const handleSendMessage = useCallback(async () => {
    try {
      const values = await form.validateFields();

      const normalizedAttachments = values.attachments?.map((attachment) => ({
        name: attachment?.name,
        url: attachment?.response || attachment?.url,
      }));

      sendToAllMessage({
        variables: {
          tenderId,
          body: values.body,
          attachments: normalizedAttachments,
          subject: getSubjectFromHtml(values.body),
        },
        onCompleted: () => {
          handleClose();
        },
        onError: (error) => {
          message.error(error.message);
        },
      });
    } catch (error) {
      console.error(error);
    }
  }, [form, sendToAllMessage, tenderId, handleClose, message]);

  const footer = useMemo(
    () => [
      <Button
        key="cancel"
        onClick={handleClose}
        disabled={sendMessageLoading || uploading}
      >
        Буцах
      </Button>,
      <Button
        key="create"
        type="primary"
        htmlType="submit"
        onClick={handleSendMessage}
        loading={sendMessageLoading}
        disabled={uploading}
      >
        Илгээх
      </Button>,
    ],
    [handleClose, handleSendMessage, sendMessageLoading, uploading],
  );

  return (
    <Modal
      title="Бүх оролцогчид мессеж илгээх"
      classNames={MODAL_CLASS_NAMES}
      open={modalOpen}
      width={860}
      footer={footer}
      onCancel={() => setModalOpen(false)}
    >
      <Form name="SendMessageToAll" layout="vertical" form={form}>
        <Form.Item
          label="Дэлгэрэнгүй мессеж"
          name="body"
          valuePropName="data"
          getValueFromEvent={(_, editor) => editor.getData()}
          rules={[{ required: true, message: "Хоосон байж болохгүй" }]}
        >
          <CKEditor editor={Editor} />
        </Form.Item>

        <Form.Item name="attachments" label="Хавсралт">
          <FileUpload multiple setUploading={setUploading}>
            <Button
              className="mb-4"
              icon={<UploadIcon className="h-4 w-4" />}
              disabled={uploading}
            >
              Upload
            </Button>
          </FileUpload>
        </Form.Item>
      </Form>
    </Modal>
  );
}
