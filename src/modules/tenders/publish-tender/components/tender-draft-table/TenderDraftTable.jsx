import * as React from "react";
import { useNavigate } from "react-router-dom";

import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar.jsx";
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton.jsx";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

import { createTenderDraftColumns } from "./columns/factory.jsx";
import { useTenderDrafts, useDeleteTenderDraft } from "../../hooks";

export default function TenderDraftTable() {
  const navigate = useNavigate();

  const { data, loading, error } = useTenderDrafts();
  const { results, pagination } = data || {};

  const {
    deleteTenderDraftMutation,
    loading: deleteLoading,
    error: deleteError,
  } = useDeleteTenderDraft();

  const handleDeleteDraft = (draftId) => {
    deleteTenderDraftMutation({
      variables: { draftId },
    });
  };

  const handleRowClick = (draft) => {
    navigate(`/tenders/create-from-draft/${draft._id}`);
  };

  const actions = {
    deleteAction: {
      handleDelete: handleDeleteDraft,
      loading: deleteLoading,
      error: deleteError,
    },
  };

  const columns = createTenderDraftColumns(actions);

  const { table } = useDataTable({
    data: results,
    columns,
    pageCount: pagination?.pages,
    initialState: {
      sorting: [
        {
          id: "createdAt",
          desc: true,
        },
      ],
      columnPinning: { right: ["actions"] },
    },
    getRowId: (row) => row._id,
  });

  if (error) {
    return <div>{error.message}</div>;
  }

  if (loading) {
    return <DataTableSkeleton columnCount={columns.length} />;
  }

  if (results?.length === 0) {
    return (
      <Empty className="flex h-full items-center justify-center">
        <EmptyHeader>
          <EmptyTitle>Хоосон байна.</EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="data-table-container">
      <DataTable table={table} onRowClick={handleRowClick}>
        <DataTableToolbar table={table} />
      </DataTable>
    </div>
  );
}
