import { useTableColumns } from "@common/components/EnhancedTable";
import { EnhancedTable } from "@common/components";

export default function RequestedDocuments({ documents }) {
  const columns = useTableColumns(
    [
      {
        title: "Бүрдүүлэх материал",
        dataIndex: "name",
      },
      {
        title: "Тайлбар",
        dataIndex: "description",
      },
    ],
    {
      showIndex: true,
    },
  );
  return (
    <EnhancedTable
      columns={columns}
      data={documents}
      rowKey={({ name }) => name}
    />
  );
}
