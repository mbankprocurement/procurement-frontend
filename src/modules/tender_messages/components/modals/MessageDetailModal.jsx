import { Space, Divider, Button, Modal, Avatar } from "antd";
import { useMemo } from "react";

import { formattedDateTime, readFileUrl } from "../../../common/utils";
import { getFileIcon } from "../../../common/components/FileUploader";
import { Eye, UserIconFilled } from "../../../../assets/icons";
import { useAppContext } from "@/app/providers/AppProvider";

const MODAL_CLASS_NAMES = {
  header: "py-3 px-4 m-0",
  footer: "py-2 px-4 mx-0 my-2 bg-[#F5F5F5] rounded-lg",
  content: "p-0",
  body: "border-t-[0.5px] border-[#E8E8E8] p-4",
};

const Attachments = ({ attachments }) => {
  return attachments.map((attachment) => {
    const FileIcon = getFileIcon(attachment);
    const fileUrl = readFileUrl(attachment);

    return (
      <div key={attachment.url}>
        <a
          href={fileUrl}
          target="_blank"
          className="flex w-full items-center justify-between rounded-md border border-[#E8E8E8] p-1 text-[#202020] hover:text-[#015EEA]"
          rel="noreferrer"
        >
          <div className="flex gap-2">
            <FileIcon className="h-6 w-6" />
            <span>{attachment?.name}</span>
          </div>
          <Eye className="h-4 w-4" />
        </a>
      </div>
    );
  });
};

export default function MessageDetailModal({
  modalOpen,
  setModalOpen,
  message,
}) {
  const footer = useMemo(() => {
    return (
      <Button
        key="cancel"
        onClick={() => {
          setModalOpen(false);
        }}
      >
        Буцах
      </Button>
    );
  }, [setModalOpen]);

  const { senderBuyer, createdAt, body, attachments } = message || {};

  const { currentUser } = useAppContext();

  return (
    <Modal
      title="Мессеж дэлгэрэнгүй"
      classNames={MODAL_CLASS_NAMES}
      open={modalOpen}
      width={680}
      onCancel={() => setModalOpen(false)}
      footer={footer}
    >
      <Space direction="vertical" size={16} className="w-full">
        {currentUser.isSupplier ? null : (
          <div className="flex gap-2">
            <div>
              <Avatar
                src={readFileUrl(senderBuyer?.profilePicture)}
                size={42}
                icon={<UserIconFilled className="h-7 w-7" />}
              ></Avatar>
            </div>

            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[#2A2A2A]">
                {senderBuyer?.email}
              </span>
              <span className="text-xs text-[#949494]">
                Илгээсэн огноо: {formattedDateTime(createdAt)}
              </span>
            </div>
          </div>
        )}

        {currentUser.isSupplier ? null : <Divider className="m-0" />}

        <div className="flex flex-col gap-2">
          <span className="text-sm text-[#11111199]">Мессеж</span>
          <div
            className="min-h-8 rounded-lg border border-[#E8E8E8] px-2"
            dangerouslySetInnerHTML={{
              __html: body,
            }}
          />
        </div>
        {attachments && attachments.length > 0 ? (
          <div className="flex flex-col gap-2">
            <span className="text-sm text-[#11111199]">Хавсралт</span>
            <Attachments attachments={attachments} />
          </div>
        ) : null}
      </Space>
    </Modal>
  );
}
