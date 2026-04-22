import { Table } from "antd";

import { useProposalTableColumns } from "./hooks/useProposalTableColumns";
import { TENDER_STATUS } from "@/modules/tenders/shared/constants";

/**
 * ProposalTable Component
 * Displays list of supplier proposals with actions
 *
 * @param {Object} props
 * @param {Array} props.proposals - List of proposal data
 * @param {Object} props.tenderData - Tender information
 * @param {Object} props.rowSelection - Ant Design row selection config
 * @param {boolean} props.loading - Loading state
 * @param {Function} props.onAwardClick - Callback when award action triggered
 * @param {Function} props.onViewDocuments - Callback when view documents triggered
 */
export default function ProposalTable({
  proposals,
  tenderData,
  rowSelection,
  loading,
  onAwardClick,
  onViewDocuments,
}) {
  const columns = useProposalTableColumns({
    tenderData,
    onAwardClick,
    onViewDocuments,
  });

  const isDisabled = tenderData.status === TENDER_STATUS.AWARDED.value;

  return (
    <Table
      dataSource={proposals}
      rowKey="_id"
      size="small"
      columns={columns}
      loading={loading}
      rowSelection={isDisabled ? null : rowSelection}
      pagination={false}
      scroll={{ x: 1400 }}
    />
  );
}
