import React, { useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { EnhancedTable, Paginator } from "@common/components";
import { useAppContext } from "@/app/providers/AppProvider";
import { useTableColumns } from "@/modules/common/components/EnhancedTable";

import { useTenders } from "../hooks";
import { createTenderColumns } from "./columns/factory";

export default function TendersTable() {
  const { tenders, loading, error, pagination } = useTenders();

  const [searchParams] = useSearchParams();
  const context = useAppContext();

  const navigate = useNavigate();

  const scope = searchParams.get("scope") || "mine";
  const status = searchParams.get("status") || "open";

  const columns = useTableColumns(
    createTenderColumns({
      status,
      searchParams,
      scope,
      context,
    }),
    {
      showIndex: true,
    },
  );

  const handleRowClick = useCallback(
    ({ _id }) => navigate(`/tenders/${_id}`),
    [navigate],
  );

  const renderPagination = useCallback(
    (total) => <Paginator total={total} />,
    [],
  );

  if (error) {
    return (
      <div className="flex items-center justify-center p-8 text-red-500">
        <span>Алдлаа гарлаа: {error.message}</span>
      </div>
    );
  }

  return (
    <EnhancedTable
      rowKey="_id"
      data={tenders}
      columns={columns}
      renderPagination={renderPagination}
      onRowClick={handleRowClick}
      loading={loading}
      scroll={{ x: 1400 }}
      totalItems={pagination.total}
    />
  );
}
