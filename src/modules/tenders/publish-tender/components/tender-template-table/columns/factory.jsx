import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";

import { Renderers } from "./renderer";
import { TEMPLATE_COLUMN_DEFINITIONS, TEMPLATE_COLUMN_KEYS } from "./schema";

export const createTenderTemplateColumns = ({ categories = [] } = {}) => {
  const keys = Object.values(TEMPLATE_COLUMN_KEYS);

  // Map categories to filter options
  const categoryOptions = categories.map((cat) => ({
    label: cat.name,
    value: cat._id,
  }));

  return keys.map((key) => {
    const config = TEMPLATE_COLUMN_DEFINITIONS[key];
    if (!config) {
      return null;
    }

    const { label, ...rest } = config;

    const column = {
      id: key,
      accessorKey: key,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label={label} />
      ),
      ...rest,
    };

    switch (key) {
      case TEMPLATE_COLUMN_KEYS.ID:
        column.cell = ({ row, table }) => Renderers.id({ row, table });
        break;

      case TEMPLATE_COLUMN_KEYS.CREATED_BY:
        column.cell = ({ row }) => Renderers.createdBy({ row });
        break;

      case TEMPLATE_COLUMN_KEYS.CREATED_AT:
        column.cell = ({ row }) => Renderers.createdAt({ row });
        break;

      case TEMPLATE_COLUMN_KEYS.TEMPLATE_TYPE:
        column.cell = ({ row }) => Renderers.templateType({ row });
        break;

      case TEMPLATE_COLUMN_KEYS.CATEGORY:
        column.cell = ({ row }) => Renderers.category({ row });
        // Set dynamic filter options from GraphQL
        column.meta = {
          ...column.meta,
          options: categoryOptions,
        };
        break;

      case TEMPLATE_COLUMN_KEYS.ACTIONS:
        column.cell = ({ row, table }) => Renderers.action({ row, table });
        break;
    }

    return column;
  });
};
