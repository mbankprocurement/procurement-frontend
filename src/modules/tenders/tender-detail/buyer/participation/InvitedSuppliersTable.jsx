import { useSearchParams, useNavigate } from "react-router-dom";
import {
  EnhancedTable,
  useTableColumns,
} from "@common/components/EnhancedTable";
import { Paginator } from "@common/components";
import { CompanyNameCell } from "@modules/companies/components/list/TableCells";

import { useInvitedSuppliers } from "@modules/tenders/hooks/detail/useSuppliers";

export default function InvitedSuppliersTable() {
  const { data = {}, loading, error } = useInvitedSuppliers();

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const results = data?.results;

  const columns = useTableColumns(
    [
      {
        title: "Төрөл",
        render: ({ isSoleTrader }) => (isSoleTrader ? "Хувь хүн" : "Компани"),
        width: 200,
      },
      {
        title: "Нийлүүлэгч",
        render: (record) => (
          <span>
            <CompanyNameCell {...record} />{" "}
          </span>
        ),
      },
    ],
    { showIndex: true, searchParams },
  );

  if (error) {
    return <h4>Something went wrong!</h4>;
  }

  const handleRowClick = (record) => {
    navigate(`/companies/${record._id}`);
  };

  return (
    <EnhancedTable
      columns={columns}
      loading={loading}
      data={results}
      rowKey="_id"
      onRowClick={handleRowClick}
      totalItems={data.pagination?.total || 0}
      renderPagination={(total) => <Paginator total={total} />}
    />
  );
}
