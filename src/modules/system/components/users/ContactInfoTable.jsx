import { useSearchParams } from "react-router-dom";
import { EnhancedTable, Paginator } from "../../../common/components";
import { useAllSystemUsers } from "../../hooks/users/useAllSystemUsers";
import { useTableColumns } from "../../../common/components/EnhancedTable";
import { useUserTableColumns } from "../../hooks/columns/useUserTableColumns";

export default function ContactInfoTable() {
  const { data, loading, pagination } = useAllSystemUsers();
  const [searchParams] = useSearchParams();

  const filterKeys = ["lastLoginDate", "role"];
  const columns = useTableColumns(useUserTableColumns(filterKeys), {
    showIndex: true,
    searchParams,
  });

  return (
    <EnhancedTable
      loading={loading}
      data={data}
      columns={columns}
      scroll={{ x: 1400 }}
      totalItems={pagination?.total || 0}
      renderPagination={(total) => <Paginator total={total} />}
    />
  );
}
