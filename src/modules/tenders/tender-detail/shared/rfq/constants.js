export const RFQ_TYPE = {
  TOTAL_PRICE: "totalPrice",
  UNIT_PRICE: "unitPrice",
};

// Stable IDs (The "Truth")
export const FIELD_ID = {
  PRODUCT_NAME: "productName",
  CURRENCY: "currency",
  UNIT: "unit",
  QUANTITY: "quantity",
  UNIT_PRICE_VAT: "unitPriceVat",
  TOTAL_PRICE_VAT: "totalPriceVat",
};

// Presentation Layer (Mongolian Text)
export const FIELD_LABELS = {
  [FIELD_ID.PRODUCT_NAME]: "Бараа, ажил үйлчилгээний нэр",
  [FIELD_ID.CURRENCY]: "Валют",
  [FIELD_ID.UNIT]: "Хэмжих нэгж",
  [FIELD_ID.QUANTITY]: "Тоо",
  [FIELD_ID.UNIT_PRICE_VAT]: "Нэгж үнэ (НӨАТ-тэй)",
  [FIELD_ID.TOTAL_PRICE_VAT]: "Нийт үнэ (НӨАТ-тэй)",
};

// Reverse Map for Excel Parsing (Label -> ID)
export const LABEL_TO_ID = Object.entries(FIELD_LABELS).reduce(
  (acc, [id, label]) => {
    acc[label] = id;
    return acc;
  },
  {},
);

export const COLUMNS_CONFIG = {
  [RFQ_TYPE.TOTAL_PRICE]: [
    FIELD_ID.PRODUCT_NAME,
    FIELD_ID.TOTAL_PRICE_VAT,
    FIELD_ID.CURRENCY,
  ],
  [RFQ_TYPE.UNIT_PRICE]: [
    FIELD_ID.PRODUCT_NAME,
    FIELD_ID.UNIT,
    FIELD_ID.QUANTITY,
    FIELD_ID.UNIT_PRICE_VAT,
    FIELD_ID.TOTAL_PRICE_VAT,
    FIELD_ID.CURRENCY,
  ],
};

/**
 * Buyer Required Fields - used when buyers upload RFQ data.
 * Buyers only need to provide product info, not pricing.
 */
export const BUYER_REQUIRED_FIELDS = {
  [RFQ_TYPE.TOTAL_PRICE]: [FIELD_ID.PRODUCT_NAME, FIELD_ID.CURRENCY],
  [RFQ_TYPE.UNIT_PRICE]: [
    FIELD_ID.PRODUCT_NAME,
    FIELD_ID.UNIT,
    FIELD_ID.QUANTITY,
    FIELD_ID.CURRENCY,
  ],
};

export const RFQ_OPTIONS = [
  { value: RFQ_TYPE.UNIT_PRICE, label: "Нэгж үнэ" },
  { value: RFQ_TYPE.TOTAL_PRICE, label: "Нийт үнэ" },
];

export const CURRENCY_OPTIONS = [
  { label: "MNT", value: "mnt" },
  { label: "USD", value: "usd" },
  { label: "CNY", value: "cny" },
];
