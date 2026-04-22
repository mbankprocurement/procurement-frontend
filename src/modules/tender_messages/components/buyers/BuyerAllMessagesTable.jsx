import { useSearchParams } from "react-router-dom";
import { useState, useCallback } from "react";
import { Flex } from "antd";
import { PaperClipOutlined } from "@ant-design/icons";

import {
  EnhancedTable,
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";

import { useToAllMessages } from "../../hooks/useDirectMessages";
import MessageDetailModal from "../modals/MessageDetailModal";
import { UserIcon } from "../../../../assets/icons";
import { readFileUrl } from "../../../common/utils";
import { PersonPlaceholderEmpty } from "../../../../assets/avatars/logos";

const Attachments = ({ attachments }) => {
  return (
    <div className="flex h-6 items-center gap-1 rounded-full border-[0.5px] border-[#E8E8E8] bg-[#F5F5F5] px-1.5">
      <PaperClipOutlined />
      <span>{attachments.length}</span>
    </div>
  );
};

export default function BuyerAllMessagesTable() {
  const [searchParams] = useSearchParams();
  const { messages, loading, error } = useToAllMessages();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const columns = useTableColumns(
    [
      {
        title: "Хэнээс",
        render: ({ senderBuyer }) => {
          return (
            <Flex gap="small">
              {TableFormatters.avatar(
                readFileUrl(senderBuyer.profilePicture),
                senderBuyer.email,
                <PersonPlaceholderEmpty />,
              )}
              <span>{senderBuyer.email}</span>
            </Flex>
          );
        },
        width: 400,
      },
      {
        title: "Огноо",
        render: ({ createdAt }) => TableFormatters.date(createdAt),
        width: 200,
      },
      {
        title: "Мессеж",
        render: ({ subject, attachments }) => {
          return (
            <div className="flex max-w-full items-center gap-2.5">
              {attachments && attachments.length > 0 ? (
                <Attachments attachments={attachments} />
              ) : null}

              <span className="overflow-hidden truncate whitespace-nowrap text-sm text-[#2A2A2A]">
                {subject}
              </span>
            </div>
          );
        },
        ellipsis: true,
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const handleRowClick = useCallback((record) => {
    setModalOpen(true);
    setSelectedMessage(record);
  }, []);

  if (error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа!
      </p>
    );
  }

  return (
    <>
      <EnhancedTable
        columns={columns}
        loading={loading}
        data={messages}
        onRowClick={handleRowClick}
      />
      <MessageDetailModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        message={selectedMessage}
      />
    </>
  );
}
