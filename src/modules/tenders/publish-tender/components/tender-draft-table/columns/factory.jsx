import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { DRAFT_COLUMN_DEFINITIONS, DRAFT_COLUMN_KEYS } from "./schema";
import { Renderers } from "./renderer";

export const createTenderDraftColumns = (actions) => {
  const keys = Object.values(DRAFT_COLUMN_KEYS);

  return keys.map((key) => {
    const config = DRAFT_COLUMN_DEFINITIONS[key];
    if (!config) {
      return null;
    }

    const { label, maxSize, ...rest } = config;

    const column = {
      id: key,
      accessorKey: key,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label={label} />
      ),
      ...(maxSize ? { maxSize } : {}),
      ...rest,
    };

    switch (key) {
      case DRAFT_COLUMN_KEYS.ID:
        column.cell = ({ row, table }) => Renderers.id({ row, table });
        break;
      case DRAFT_COLUMN_KEYS.TITLE:
        column.cell = ({ row }) => Renderers.title({ row });
        break;
      case DRAFT_COLUMN_KEYS.PROCUREMENT_METHOD:
        column.cell = ({ row }) => Renderers.procurementMethod({ row });
        break;

      case DRAFT_COLUMN_KEYS.CREATED_BY:
        column.cell = ({ row }) => Renderers.createdBy({ row });
        break;
      case DRAFT_COLUMN_KEYS.CREATED_AT:
        column.cell = ({ row }) => Renderers.createdAt({ row });
        break;
      case DRAFT_COLUMN_KEYS.ACTIONS:
        column.cell = ({ row }) => Renderers.delete({ row }, actions);
        break;
    }

    return column;
  });
};
