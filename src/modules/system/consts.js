const mailDeliveriesStatus = {
  pending: "Хүлээгдэж буй",
  Open: "Нээсэн",
  Delivery: "Очсон",
  Rejected: "Очоогүй",
};

export const roles = {
  supplier: "Нийлүүлэгч",
  admin: "Админ",
  superadmin: "Систем админ",
  user: "Хэрэглэгч",
};

// System user roles
const systemRoles = [
  {
    label: "Систем Админ",
    value: "superadmin",
  },
  {
    label: "Админ",
    value: "admin",
  },
  {
    label: "Хэрэглэгч",
    value: "user",
  },
];

// System active stats
const activityStats = [
  {
    label: "Идэвхтэй",
    value: true,
  },
  {
    label: "Идэвхгүй",
    value: false,
  },
];

const commonRules = [
  {
    required: true,
    message: "Тус талбар хоосон байж болохгүй",
  },
];

const sectorOptions = [
  { value: "1", label: "Telecom" },
  { value: "2", label: "Power & Energy" },
  { value: "3", label: "Property" },
  { value: "4", label: "FMCG" },
  { value: "5", label: "Service" },
  { value: "6", label: "Other" },
];

const branchTypeOptions = [
  {
    value: "joint",
    label: "Хамтарсан компани",
  },
  {
    value: "subsidiary",
    label: "Охин компани​",
  },
  {
    value: "associate",
    label: "Хараат компани",
  },
];

const sectorOptionsMap = {
  1: "Telecom",
  2: "Power & Energy",
  3: "Property",
  4: "FMCG",
  5: "Service",
  6: "Other",
};

const branchTypeMap = {
  joint: "Хамтарсан компани",
  subsidiary: "Охин компани​",
  associate: "Хараат компани",
};

const sectorTypeMap = {
  1: "Telecom",
  2: "Power & Energy",
  3: "Property",
  4: "FMCG",
  5: "Service",
  6: "Other",
};

export {
  mailDeliveriesStatus,
  systemRoles,
  activityStats,
  commonRules,
  sectorOptions,
  branchTypeMap,
  sectorOptionsMap,
  branchTypeOptions,
  sectorTypeMap,
};
