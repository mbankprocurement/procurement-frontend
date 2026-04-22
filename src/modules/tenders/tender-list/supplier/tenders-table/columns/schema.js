// Generic column shapes
export const COLUMN_KEYS = {
  SUBSCRIBER: "subscriber",
  NUMBER: "number",
  NAME: "tenderName",
  DATES: {
    PUBLISH: "publishDate",
    REGISTER: "registerDate",
    CLOSE: "closeDate",
  },
  TIMING: {
    UNTIL_CLOSE_DATE: "untilCloseDate",
  },
  TENDER_STATUS: "status",
  RESPONSE_STATUS: "responseStatus",
};

export const COLUMN_DEFINITIONS = {
  [COLUMN_KEYS.SUBSCRIBER]: {
    title: "Захиалагч",
    width: 310,
    fixed: "left",
    sorter: false,
  },
  [COLUMN_KEYS.NUMBER]: { title: "Зарын дугаар", width: 150 },
  [COLUMN_KEYS.NAME]: {
    title: "Худалдан авалтын нэр",
    width: 560,
    ellipsis: true,
  },

  // Status
  [COLUMN_KEYS.TENDER_STATUS]: {
    title: "Зарын төлөв",
    width: 180,
  },
  [COLUMN_KEYS.RESPONSE_STATUS]: {
    title: "Миний төлөв",
    width: 180,
  },

  // Dates
  [COLUMN_KEYS.DATES.PUBLISH]: { title: "Эхлэх огноо", width: 190 },
  [COLUMN_KEYS.DATES.REGISTER]: { title: "Бүртгэл хаах огноо", width: 190 },
  [COLUMN_KEYS.DATES.CLOSE]: { title: "Хаах огноо", width: 190 },
  [COLUMN_KEYS.TIMING.UNTIL_CLOSE_DATE]: {
    title: "Үлдсэн хугацаа",
    width: 200,
  },
};
