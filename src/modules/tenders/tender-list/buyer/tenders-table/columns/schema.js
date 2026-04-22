// Generic column shapes
export const COLUMN_KEYS = {
  SUBSCRIBER: "subscriber",
  NUMBER: "number",
  NAME: "tenderName",
  BUDGET: "budget.amount",
  OFFICER: "accessOfficer",
  DATES: {
    PUBLISH: "publishDate",
    REGISTER: "registerDate",
    CLOSE: "closeDate",
    OPEN: "proposalOpenedDate",
  },
  STATS: {
    SUPPLIER: "supplierCount",
    REGISTERED: "stats.totalResponses",
    CONFIRMED: "stats.confirmedResponses",
    REJECTED: "stats.rejectedResponses",
    MESSAGES: "stats.totalMessages",
    PROPOSALS: "stats.proposalCount",
    WINNERS: "winnersCount",
    LOSERS: "notAwardedCount",
    AWARDED_AMOUNT: "stats.totalAwardedAmount",
  },
  TIMING: {
    EVAL_DAYS: "evaluationDuration",
  },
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
  [COLUMN_KEYS.BUDGET]: { title: "Төсөв", width: 200 },
  [COLUMN_KEYS.STATS.AWARDED_AMOUNT]: { title: "Шалгарсан дүн", width: 200 },
  [COLUMN_KEYS.OFFICER]: { title: "Ажилтан", width: 180, sorter: false },

  // Dates
  [COLUMN_KEYS.DATES.PUBLISH]: { title: "Эхлэх огноо", width: 190 },
  [COLUMN_KEYS.DATES.REGISTER]: { title: "Бүртгэл хаах огноо", width: 190 },
  [COLUMN_KEYS.DATES.CLOSE]: { title: "Үнийн санал өгөх огноо", width: 200 },
  [COLUMN_KEYS.DATES.OPEN]: {
    title: "Нээсэн огноо",
    width: 190,
    align: "center",
  },

  // Stats
  [COLUMN_KEYS.STATS.SUPPLIER]: {
    title: "Урилга явсан",
    width: 150,
    align: "center",
  },
  [COLUMN_KEYS.STATS.REGISTERED]: {
    title: "Бүртүүлсэн",
    width: 140,
    align: "center",
  },
  [COLUMN_KEYS.STATS.CONFIRMED]: {
    title: "Зөвшөөрсөн",
    width: 140,
    align: "center",
  },
  [COLUMN_KEYS.STATS.REJECTED]: {
    title: "Татгалзсан",
    width: 140,
    align: "center",
  },
  [COLUMN_KEYS.STATS.MESSAGES]: {
    title: "Мессеж ирсэн",
    width: 140,
    align: "center",
  },
  [COLUMN_KEYS.STATS.PROPOSALS]: {
    title: "Ирсэн санал",
    width: 140,
    align: "center",
  },

  // Results
  [COLUMN_KEYS.TIMING.EVAL_DAYS]: {
    title: "Үнэлсэн хугацаа",
    width: 190,
    align: "center",
  },
  [COLUMN_KEYS.STATS.WINNERS]: {
    title: "Шалгарсан",
    width: 140,
    align: "center",
  },
  [COLUMN_KEYS.STATS.LOSERS]: {
    title: "Шалгараагүй",
    width: 140,
    align: "center",
  },
};
