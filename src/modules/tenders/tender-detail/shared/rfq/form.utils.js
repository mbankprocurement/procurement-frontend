import { FIELD_ID, RFQ_TYPE } from "./constants";

/**
 * Format number with commas for display
 */
export const formatNumber = (value) => {
  if (!value) return "";
  const num =
    typeof value === "string" ? parseFloat(value.replace(/,/g, "")) : value;
  if (isNaN(num)) return "";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    num,
  );
};

/**
 * Clean formatted number string to a plain float for submission
 */
export const cleanNumber = (val) => parseFloat(String(val).replace(/,/g, ""));

/**
 * Map API rfq products to Ant Design form-compatible values
 */
export const formatRfqProductsForForm = (products) =>
  products.map((p) => ({
    _id: p._id,
    [FIELD_ID.PRODUCT_NAME]: p.productName,
    [FIELD_ID.UNIT]: p.unit,
    [FIELD_ID.QUANTITY]: p.quantity,
    [FIELD_ID.UNIT_PRICE_VAT]: formatNumber(p.unitPriceVat),
    [FIELD_ID.TOTAL_PRICE_VAT]: formatNumber(p.totalPriceVat),
    [FIELD_ID.CURRENCY]: p.currency,
  }));

/**
 * Reconstruct RFQ payload from form values for GraphQL submission
 */
export const buildRfqPayload = (formRfqValues, rfqType) => {
  if (!formRfqValues) return null;

  return {
    type: rfqType,
    products: formRfqValues.map((item) => {
      const base = {
        _id: item._id,
        productName: item[FIELD_ID.PRODUCT_NAME],
        currency: item[FIELD_ID.CURRENCY],
      };

      if (rfqType === RFQ_TYPE.TOTAL_PRICE) {
        return {
          ...base,
          totalPriceVat: cleanNumber(item[FIELD_ID.TOTAL_PRICE_VAT]),
        };
      }

      return {
        ...base,
        unit: item[FIELD_ID.UNIT],
        quantity: cleanNumber(item[FIELD_ID.QUANTITY]),
        unitPriceVat: cleanNumber(item[FIELD_ID.UNIT_PRICE_VAT]),
        totalPriceVat: cleanNumber(item[FIELD_ID.TOTAL_PRICE_VAT]),
      };
    }),
  };
};

/**
 * Build document form initial values from API documents array
 */
export const formatDocumentsForForm = (documents) => {
  const values = {};
  documents.forEach((item, idx) => {
    values[`files_${idx}`] =
      item.file?.map((f) => ({ name: f.name, url: f.url })) || [];
    values[`notes_${idx}`] = item.notes || "";
  });
  return values;
};

/**
 * Reconstruct documents payload from form values for submission
 */
export const buildDocumentsPayload = (documents, formValues) =>
  documents.map((item, index) => ({
    name: item.name,
    file: (formValues[`files_${index}`] || []).map((f) => ({
      name: f.name,
      url: f.response || f.url,
    })),
    notes: formValues[`notes_${index}`] || "",
  }));
