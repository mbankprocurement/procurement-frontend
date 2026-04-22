import { useSearchParams } from "react-router-dom";
import { useState, lazy, Suspense } from "react";

import { EnhancedTable, Loading, Paginator } from "../../../common/components";
import { useTableColumns } from "../../../common/components/EnhancedTable";
import { useBranchCompanies } from "../../hooks/companies/useBranchCompanies";

import { useCompaniesTableColumns } from "../../hooks/columns/useCompaniesTableColumns";

const CompanyEditModal = lazy(() => import("./CompanyEditModal"));

export default function BranchCompaniesTable() {
  const [searchParams] = useSearchParams();

  const { data, loading, pagination } = useBranchCompanies();
  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState([]);

  const columns = useTableColumns(useCompaniesTableColumns(), {
    showIndex: true,
    searchParams,
  });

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
        <Suspense fallback={<Loading />}>
          <CompanyEditModal
            open={open}
            setOpen={setOpen}
            formData={selectedData}
          />
        </Suspense>
      )}
    </>
  );
}
