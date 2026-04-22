export const ACTION_TYPES = {
  SET_TENDER_STATUS: "SET_TENDER_STATUS",
  SET_SELECTED_COMPANY: "SET_SELECTED_COMPANY",
  SET_SELECTED_START_DATE: "SET_SELECTED_START_DATE",
  SET_SELECTED_END_DATE: "SET_SELECTED_END_DATE",
  SET_COMPANY_TYPE: "SET_COMPANY_TYPE",
  SET_SECTOR_TYPE: "SET_SECTOR_TYPE",
};

export const TENDER_STATUSES = [
  { type: "active", url: "/tenders?status=open", label: "Идэвхтэй" },
  { type: "closed", url: "/tenders?status=registerClosed", label: "Хаасан" },
  {
    type: "reviewing",
    url: "/tenders?status=closed",
    label: "Үнэлгээ хийж байгаа",
  },
  { type: "history", url: "/tenders?status=awarded", label: "Түүх" },
  { type: "cancelled", url: "/tenders?status=canceled", label: "Цуцалсан" },
  { type: "total", url: null, label: "Нийт" },
];

export const COMPANY_STATUSES = [
  {
    type: "confirmed",
    url: "/companies?filter=confirmed",
    label: "Баталгаажсан",
  },
  {
    type: "pending",
    url: "/companies?filter=pending",
    label: "Хүлээгдэж буй",
    cn: "text-red-500",
  },
  { type: "total", url: null, label: "Зассан" },
  { type: "mbank", url: null, label: "Мбанк", cn: "text-green-500" },
];

export const SECTOR_OPTIONS = [
  { value: "all", label: "Бүгд" },
  { value: "4", label: "FMCG" },
  { value: "6", label: "Other" },
  { value: "2", label: "Power & Energy" },
  { value: "3", label: "Property" },
  { value: "5", label: "Service" },
  { value: "1", label: "Telecom" },
];

export const INITIAL_STATE = {
  tenderStatus: "total",
  companyType: "total",
  selectedStartDate: "2026-01-01",
  selectedEndDate: "2026-12-31",
  sectorType: "all",
  selectedCompanyId: [],
};
