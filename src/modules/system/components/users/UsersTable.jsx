import { Spin } from "antd";
import { useState, lazy, Suspense } from "react";
import { useSearchParams } from "react-router-dom";

import { EnhancedTable, Paginator } from "../../../common/components";
import useSystemUsers from "../../hooks/users/useSystemUsers";
import { useTableColumns } from "../../../common/components/EnhancedTable";
import { useUserTableColumns } from "../../hooks/columns/useUserTableColumns";

const UserEditModal = lazy(() => import("./UserEditModal"));

export default function SystemUsersTable() {
  const { data, loading, pagination } = useSystemUsers();

  const [searchParams] = useSearchParams();

  const columns = useTableColumns(useUserTableColumns(), {
    showIndex: true,
    searchParams,
  });

  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState({});

  const handleRowClick = (row) => {
    setOpen(true);
    setSelectedData(row);
  };

  return (
    <>
      <EnhancedTable
        loading={loading}
        data={data}
        columns={columns}
        scroll={{ x: 1400 }}
        totalItems={pagination?.total || 0}
        renderPagination={(total) => <Paginator total={total} />}
        onRowClick={handleRowClick}
      />
      {open && (
        <Suspense fallback={<Spin />}>
          <UserEditModal
            open={open}
            setOpen={setOpen}
            formData={selectedData}
          />
        </Suspense>
      )}
    </>
  );
}
