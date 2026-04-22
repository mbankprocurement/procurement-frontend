import { useMemo } from "react";

import { formattedDateTime } from "@/modules/common/utils";
import { useTableColumns } from "@/modules/common/components/EnhancedTable";

import {
  SupplierCell,
  PriceCell,
  AttachmentCell,
  StatusCell,
  AwardedAmountCell,
} from "../cells";

/**
 * Custom hook for generating proposal table columns
 * Separates column configuration from presentation logic
 *
 * @param {Object} options
 * @param {Object} options.tenderData - Tender data for conditional column visibility
 * @param {Function} options.onAwardClick - Callback when award button is clicked
 * @param {Function} options.onViewDocuments - Callback when view documents button is clicked
 * @returns {Array} Table columns configuration
 */
export function useProposalTableColumns({
  tenderData,
  onAwardClick,
  onViewDocuments,
}) {
  const { isProposalOpened, _id: tenderId } = tenderData;

  const columnConfig = useMemo(
    () => [
      {
        title: "Нийлүүлэгч",
        dataIndex: "supplier",
        key: "supplier",
        width: 400,
        ellipsis: true,
        render: (_, record) => <SupplierCell supplier={record.supplier} />,
      },
      {
        title: "Үнийн санал",
        key: "price",
        width: 170,
        render: (_, record) => <PriceCell respondedRfq={record.respondedRfq} />,
        hidden: !isProposalOpened,
      },
      {
        title: "Илгээсэн огноо",
        dataIndex: "sentDate",
        key: "sentDate",
        width: 200,
        render: (sentDate) => formattedDateTime(sentDate),
      },
      {
        title: "Хавсралт",
        key: "attachments",
        width: 250,
        render: (_, record) => (
          <AttachmentCell
            record={record}
            tenderId={tenderId}
            onViewDocuments={onViewDocuments}
          />
        ),
        hidden: !isProposalOpened,
      },
      {
        title: "Хариу",
        key: "status",
        width: 170,
        render: (_, record) => (
          <StatusCell
            record={record}
            tenderData={tenderData}
            onAwardClick={onAwardClick}
          />
        ),
        hidden: !isProposalOpened,
      },
      {
        title: "Шалгарсан дүн",
        key: "awardedAmount",
        width: 200,
        render: (_, record) => (
          <AwardedAmountCell internalFields={record.internalFields} />
        ),
        hidden: !isProposalOpened,
      },
    ],
    [isProposalOpened, tenderId, tenderData, onAwardClick, onViewDocuments],
  );

  return useTableColumns(columnConfig, { showIndex: true });
}
