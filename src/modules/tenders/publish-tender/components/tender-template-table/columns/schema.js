import { TEMPLATE_TYPE_LABELS } from "@/modules/tenders/shared/constants";

export const TEMPLATE_COLUMN_KEYS = {
  ID: "_id",
  TEMPLATE_NAME: "templateName",
  TEMPLATE_TYPE: "templateType",
  CATEGORY: "category",
  CREATED_BY: "createdBy",
  CREATED_AT: "createdAt",
  USED_COUNT: "usedCount",
  ACTIONS: "actions",
};

export const TEMPLATE_COLUMN_DEFINITIONS = {
  [TEMPLATE_COLUMN_KEYS.ID]: {
    label: "№",
    maxSize: 10,
    enableSorting: false,
    enableHiding: false,
  },
  [TEMPLATE_COLUMN_KEYS.TEMPLATE_NAME]: {
    label: "Загварын нэр",
    meta: {
      label: "Загварын нэр",
      placeholder: "Загварын нэрээр хайх",
      variant: "text",
    },
    enableColumnFilter: true,
  },
  [TEMPLATE_COLUMN_KEYS.TEMPLATE_TYPE]: {
    label: "Загварын төрөл",
    meta: {
      label: "Загварын төрөл",
      variant: "multiSelect",
      options: Object.entries(TEMPLATE_TYPE_LABELS).map(([key, value]) => ({
        label: value,
        value: key,
      })),
    },
    enableColumnFilter: true,
  },
  [TEMPLATE_COLUMN_KEYS.CATEGORY]: {
    label: "Ангилал",
    meta: {
      label: "Ангилал",
      variant: "multiSelect",
      options: [],
    },
    enableColumnFilter: true,
  },
  [TEMPLATE_COLUMN_KEYS.CREATED_BY]: {
    label: "Хэрэглэгч",
  },
  [TEMPLATE_COLUMN_KEYS.CREATED_AT]: {
    label: "Огноо",
  },
  [TEMPLATE_COLUMN_KEYS.USED_COUNT]: {
    label: "Ашигласан тоо",
  },
  [TEMPLATE_COLUMN_KEYS.ACTIONS]: {
    label: "",
    enableSorting: false,
    enableHiding: false,
    maxSize: 32,
  },
};
