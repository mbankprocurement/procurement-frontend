import { useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { EnhancedTable, Paginator } from "@/modules/common/components";
import { createTenderColumns } from "./columns/factory";

export default function SupplierListTable({ tendersQuery = {} }) {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const columns = createTenderColumns({ searchParams });

  const handleRowClick = useCallback(
    ({ _id }) => {
      navigate(`/supplier-tenders/${_id}`);
    },
    [navigate],
  );

  const { data, loading } = tendersQuery;

  return (
    <EnhancedTable
      columns={columns}
      loading={loading}
      data={data?.results}
      totalItems={data?.pagination?.total || 0}
      onRowClick={handleRowClick}
      renderPagination={(total) => <Paginator total={total} />}
      scroll={{ x: 1400 }}
    />
  );
}
