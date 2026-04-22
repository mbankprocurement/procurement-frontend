import * as React from "react";
import { useQuery } from "@apollo/client";
import { useTenderTemplates } from "../../hooks";
import { createTenderTemplateColumns } from "./columns/factory";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { DataTable } from "@/components/data-table/data-table";
import queries from "../../graphql/queries";
import TemplatePreview from "../TemplatePreview";

export default function TenderTemplateTable() {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = React.useState(null);

  const { data, loading, error } = useTenderTemplates();
  const { results, pagination } = data || {};

  // Fetch categories for filter options
  const { data: categoriesData } = useQuery(queries.PARENT_CATEGORIES);
  const categories = categoriesData?.parentCategories || [];

  const columns = createTenderTemplateColumns({ categories });

  const handlePreview = (template) => {
    setPreviewOpen(true);
    setSelectedTemplateId(template._id);
  };

  const { table } = useDataTable({
    data: results,
    columns,
    pageCount: pagination?.pages,
    getRowId: (row) => row._id,
    initialState: {
      sorting: [
        {
          id: "createdAt",
          desc: true,
        },
      ],
      columnPinning: { right: ["actions"] },
    },
  });

  if (error) {
    return <div>{error.message}</div>;
  }

  if (loading) {
    return <DataTableSkeleton columnCount={columns?.length} />;
  }

  return (
    <div className="data-table-container">
      <DataTable table={table} onRowClick={handlePreview}>
        <DataTableToolbar table={table}></DataTableToolbar>
      </DataTable>
      <TemplatePreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        templateId={selectedTemplateId}
      />
    </div>
  );
}
