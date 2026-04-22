export const RFQ_TYPE = {
  TOTAL_PRICE: "totalPrice",
  UNIT_PRICE: "unitPrice",
};

export const FIELD_KEYS = {
  PRODUCT_NAME: "Бараа, ажил үйлчилгээний нэр",
  CURRENCY: "Валют",
  UNIT: "Хэмжих нэгж",
  QUANTITY: "Тоо",
  UNIT_PRICE_VAT: "Нэгж үнэ (НӨАТ-тэй)",
  TOTAL_PRICE_VAT: "Нийт үнэ (НӨАТ-тэй)",
};

export const FIELD_VALUES = {
  productName: FIELD_KEYS.PRODUCT_NAME,
  currency: FIELD_KEYS.CURRENCY,
  unit: FIELD_KEYS.UNIT,
  quantity: FIELD_KEYS.QUANTITY,
  unitPriceVat: FIELD_KEYS.UNIT_PRICE_VAT,
  totalPriceVat: FIELD_KEYS.TOTAL_PRICE_VAT,
};

export const HEADERS_BY_TYPE = {
  [RFQ_TYPE.TOTAL_PRICE]: [
    FIELD_KEYS.PRODUCT_NAME,
    FIELD_KEYS.TOTAL_PRICE_VAT,
    FIELD_KEYS.CURRENCY,
  ],
  [RFQ_TYPE.UNIT_PRICE]: [
    FIELD_KEYS.PRODUCT_NAME,
    FIELD_KEYS.UNIT,
    FIELD_KEYS.QUANTITY,
    FIELD_KEYS.UNIT_PRICE_VAT,
    FIELD_KEYS.TOTAL_PRICE_VAT,
    FIELD_KEYS.CURRENCY,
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
