import { PROCUREMENT_METHOD_LABELS } from "@/modules/tenders/shared/constants";

export const DRAFT_COLUMN_KEYS = {
  ID: "_id",
  TITLE: "title",
  PROCUREMENT_METHOD: "procurementMethod",
  CREATED_BY: "createdBy",
  CREATED_AT: "createdAt",
  ACTIONS: "actions",
};

export const DRAFT_COLUMN_DEFINITIONS = {
  [DRAFT_COLUMN_KEYS.ID]: {
    label: "№",
    maxSize: 10,
    enableSorting: false,
    enableHiding: false,
  },
  [DRAFT_COLUMN_KEYS.TITLE]: {
    label: "Худалдан авалтын нэр",
    maxSize: 450,
    meta: {
      label: "Худалдан авалтын нэр",
      placeholder: "Худалдан авалтын нэрээр хайх",
      variant: "text",
    },
    enableColumnFilter: true,
  },
  [DRAFT_COLUMN_KEYS.PROCUREMENT_METHOD]: {
    label: "Төрөл",
    meta: {
      label: "Төрөл",
      variant: "multiSelect",
      options: Object.entries(PROCUREMENT_METHOD_LABELS).map(
        ([key, value]) => ({
          label: value,
          value: key,
        }),
      ),
    },
    enableColumnFilter: true,
  },
  [DRAFT_COLUMN_KEYS.CREATED_BY]: {
    label: "Ажилтан",
  },
  [DRAFT_COLUMN_KEYS.CREATED_AT]: {
    label: "Огноо",
  },
  [DRAFT_COLUMN_KEYS.ACTIONS]: {
    label: "",
    enableSorting: false,
    enableHiding: false,
    maxSize: 32,
  },
};
