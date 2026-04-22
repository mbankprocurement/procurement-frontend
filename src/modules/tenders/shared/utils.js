import { USER_ROLES } from "./constants";

export const formatCurrency = (amount) => {
  const formatted = new Intl.NumberFormat("mn-MN", {
    style: "decimal",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s/g, "");

  return `${formatted} ₮`;
};

export const hasFullTenderAccess = (tender, user) => {
  if (!tender || !user) return false;

  const { accessOfficer, subscriber } = tender;
  const { _id, role, responsibleCompanyIds = [] } = user;

  if (_id === accessOfficer?._id) return true;
  if (role === USER_ROLES.SUPERADMIN) return true;

  if (
    role === USER_ROLES.ADMIN &&
    responsibleCompanyIds.includes(subscriber?._id)
  ) {
    return true;
  }

  return false;
};
