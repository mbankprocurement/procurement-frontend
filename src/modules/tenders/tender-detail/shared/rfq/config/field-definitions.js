import { FIELD_ID } from "../constants";

// Define field types to decouple from specific implementations
export const FIELD_TYPE = {
  TEXT: "text",
  SELECT: "select",
  NUMBER: "number",
  DISABLED: "disabled",
};

// Pure configuration object - no React/JSX here
export const FIELD_DEFINITIONS = {
  [FIELD_ID.PRODUCT_NAME]: {
    type: FIELD_TYPE.TEXT,
    width: 300,
    required: true,
    buyerEditable: true, // Buyers can edit product name
  },

  [FIELD_ID.CURRENCY]: {
    type: FIELD_TYPE.SELECT,
    width: 150,
    required: true,
    optionsKey: "currency",
    buyerEditable: true, // Buyers can set currency
    supplierEditable: true,
    validator: (value, options) =>
      !value || options.some((c) => c.value === value)
        ? null
        : "Unsupported currency",
  },

  [FIELD_ID.UNIT]: {
    type: FIELD_TYPE.SELECT,
    width: 150,
    required: true,
    optionsKey: "unit",
    buyerEditable: true, // Buyers can set unit
    validator: (value, options) =>
      !value || options.some((u) => u.value === value) ? null : "invalid unit",
  },

  [FIELD_ID.QUANTITY]: {
    type: FIELD_TYPE.NUMBER,
    width: 150,
    required: true,
    validator: (value) =>
      !value || value > 0 ? null : "Тоо нь 0-ээс их байх ёстой",
    buyerEditable: true, // Buyers can set quantity
  },

  [FIELD_ID.UNIT_PRICE_VAT]: {
    type: FIELD_TYPE.NUMBER,
    width: 200,
    supplierEditable: true,
    required: true,
    validator: (value) => (value > 0 ? null : "Үнэ нь 0-ээс их байх ёстой"),
    hasAutoCalc: true, // Triggers totalPriceVat recalculation
    // buyerEditable: false - Buyers cannot set pricing
  },

  [FIELD_ID.TOTAL_PRICE_VAT]: {
    type: FIELD_TYPE.NUMBER,
    width: 200,
    required: true,
    validator: (value) =>
      value > 0 ? null : "Нийт үнэ нь 0-ээс их байх ёстой",
    supplierEditable: true, // Only for total price type; disabled for unit price type (auto-calc)
    // buyerEditable: false - Buyers cannot set pricing
  },
};
