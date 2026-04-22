import { useMemo } from "react";

const parseNumber = (value) => {
  if (value == null || value === "") return 0;
  if (typeof value === "number") return value;
  return parseFloat(String(value).replace(/,/g, "")) || 0;
};

/**
 * Custom hook to calculate RFQ summary totals
 * @param {Array} products - Array of product items
 * @returns {Object} - { totalQuantity, totalPrice, hasSummaryData }
 */
export const useRfqSummary = (products) => {
  return useMemo(() => {
    if (!products?.length) {
      return { totalQuantity: 0, totalPrice: 0, hasSummaryData: false };
    }

    const totalQuantity = products.reduce(
      (sum, item) => sum + parseNumber(item.quantity),
      0,
    );

    const totalPrice = products.reduce(
      (sum, item) => sum + parseNumber(item.totalPriceVat),
      0,
    );

    // Only show summary if there's at least one valid price
    const hasSummaryData = products.some(
      (item) => item.totalPriceVat != null && item.totalPriceVat !== "",
    );

    return { totalQuantity, totalPrice, hasSummaryData };
  }, [products]);
};
