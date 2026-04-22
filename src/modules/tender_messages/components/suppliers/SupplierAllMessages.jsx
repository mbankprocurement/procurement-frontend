import { Card } from "antd";
import { useSearchParams } from "react-router-dom";
import { useState, useCallback } from "react";
import { PaperClipOutlined } from "@ant-design/icons";

import { useToAllMessages } from "../../hooks/useDirectMessages";
import { EnhancedTable } from "../../../common/components";
import {
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";
import MessageDetailModal from "../modals/MessageDetailModal";

const Attachments = ({ attachments }) => {
  return (
    <div className="flex h-6 items-center gap-1 rounded-full border-[0.5px] border-[#E8E8E8] bg-[#F5F5F5] px-1.5">
      <PaperClipOutlined />
      <span>{attachments.length}</span>
    </div>
  );
};

export default function SupplierAllMessages() {
  const { messages, loading, error } = useToAllMessages();

  const [searchParams] = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const columns = useTableColumns(
    [
      {
        title: "Огноо",
        render: ({ createdAt }) => TableFormatters.date(createdAt),
        width: "40%",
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
        width: "60%",
        ellipsis: true,
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const handleOnRowClick = useCallback((record) => {
    setSelectedMessage(record);
    setModalOpen(true);
  }, []);

  if (error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа!
      </p>
    );
  }

  return (
    <Card
      styles={{
        body: {
          padding: 16,
        },
        header: {
          padding: 16,
        },
      }}
      title={<CardTitle />}
    >
      <EnhancedTable
        columns={columns}
        loading={loading}
        data={messages}
        onRowClick={handleOnRowClick}
      />
      <MessageDetailModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        message={selectedMessage}
      />
    </Card>
  );
}

const CardTitle = () => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-base font-semibold">
        Захиалагчаас бүх оролцогчид илгээсэн мессеж
      </span>
    </div>
  );
};
