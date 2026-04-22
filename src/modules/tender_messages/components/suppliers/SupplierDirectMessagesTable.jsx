import { useCallback } from "react";
import { Flex } from "antd";
import { useSearchParams } from "react-router-dom";

import { EnhancedTable } from "../../../common/components";
import {
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";
import { readFileUrl } from "../../../common/utils";
import {
  useSuppliersRootMessages,
  useMarkAsSeen,
} from "../../hooks/useDirectMessages";

export default function SupplierDirectMessagesTable({
  setRootMessageId,
  setDrawerOpen,
}) {
  const { rootMessages, loading, error } = useSuppliersRootMessages();

  const [searchParams] = useSearchParams();
  const columns = useTableColumns(
    [
      {
        title: "Захиалагч",
        render: ({ subscriber, readSupplierIds }) => {
          const isSeen = readSupplierIds?.length > 0;
          const avatarUrl = readFileUrl(subscriber.profilePicture);
          return (
            <Flex gap="small">
              {TableFormatters.avatar(avatarUrl)}
              <div className="flex items-center gap-2">
                <span
                  className={isSeen ? null : "font-semibold text-[#015EEA]"}
                >
                  {subscriber.fullCompanyName}
                </span>
                {isSeen ? null : (
                  <div className="h-2 w-2 rounded-full bg-[#015EEA]" />
                )}
              </div>
            </Flex>
          );
        },
        width: "20%",
      },
      {
        title: "Огноо",
        render: ({ updatedAt, createdAt }) =>
          TableFormatters.date(updatedAt || createdAt),
        width: "20%",
      },
      {
        title: "Мессеж",
        render: ({ subject, readSupplierIds }) => {
          const isSeen = readSupplierIds?.length > 0;
          return (
            <span className={isSeen ? null : "font-semibold text-[#015EEA]"}>
              {subject}
            </span>
          );
        },
        ellipsis: {
          showTitle: false,
        },
        width: "60%",
      },
    ],
    {
      searchParams,
      showIndex: true,
    },
  );

  const { markAsSeen } = useMarkAsSeen();

  const handleOnRowClick = useCallback(
    (record) => {
      markAsSeen({
        variables: {
          messageId: record._id,
        },
        onCompleted: () => {
          setRootMessageId(record._id);
          setDrawerOpen(true);
        },
      });
    },
    [markAsSeen, setDrawerOpen, setRootMessageId],
  );

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center text-red-500">
        Алдаа гарлаа!
      </div>
    );
  }

  return (
    <EnhancedTable
      columns={columns}
      data={rootMessages}
      loading={loading}
      onRowClick={handleOnRowClick}
    />
  );
}
