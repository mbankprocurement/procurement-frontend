export const USER_ROLES = {
  USER: "user",
  ADMIN: "admin",
  SUPERADMIN: "superadmin",
  SUPPLIER: "supplier",
};

export const TENDER_STATUS = {
  CREATE: "create",
  OPEN: "open",
  REGISTER_CLOSED: "registerClosed",
  CLOSED: "closed",
  AWARDED: "awarded",
  CANCELED: "canceled",
  EMPTY_PROPOSAL: "emptyProposal",
  SHORTLISTED: "shortlisted",
};

export const TENDER_STATUS_CONFIGS = {
  [TENDER_STATUS.CREATE]: {
    value: "create",
    label: "Төлөвлөсөн",
    color: "#107569",
    backgroundColor: "#CCFBEF",
  },
  [TENDER_STATUS.OPEN]: {
    value: "open",
    label: "Идэвхтэй",
    color: "#175CD3",
    backgroundColor: "#D1E9FF",
  },
  [TENDER_STATUS.REGISTER_CLOSED]: {
    value: "registerClosed",
    label: "Бүртгэл хаасан",
    color: "#5925DC",
    backgroundColor: "#EBE9FE",
  },
  [TENDER_STATUS.CLOSED]: {
    value: "closed",
    label: "Үнэлгээ хийж байгаа",
    color: "#B54708",
    backgroundColor: "#FEF0C7",
  },

  [TENDER_STATUS.AWARDED]: {
    value: "awarded",
    label: "Түүх",
    color: "#363F72",
    backgroundColor: "#EAECF5",
  },
  [TENDER_STATUS.CANCELED]: {
    value: "canceled",
    label: "Цуцалсан",
    color: "#B42318",
    backgroundColor: "#FEE4E2",
  },
  [TENDER_STATUS.EMPTY_PROPOSAL]: {
    value: "emptyProposal",
    label: "Зар хаасан",
    color: "#616161",
    backgroundColor: "#E8E8E8",
  },

  [TENDER_STATUS.SHORTLISTED]: {
    value: "shortlisted",
    label: "Дахин санал",
    color: "#9F1AB1",
    backgroundColor: "#FBE8FF",
  },
};

export const RESPONSE_STATES = {
  PENDING: "pending",
  QUALIFIED: "qualified",
  UN_QUALIFIED: "unQualified",
  SEND_PROPOSAL: "sendProposal",
  NOT_SEND_PROPOSAL: "notSendProposal",
  AWARDED: "awarded",
  NOT_AWARDED: "notAwarded",
  SEND_REPROPOSAL: "sendReproposal",
  NOT_SEND_REPROPOSAL: "notSendReproposal",
};

export const RESPONSE_STATE_CONFIGS = {
  [RESPONSE_STATES.PENDING]: {
    value: RESPONSE_STATES.PENDING,
    label: "Хүсэлт илгээсэн",
    text: "#175CD3",
    border: "#53B1FD",
    icon: "#2E90FA",
  },
  [RESPONSE_STATES.QUALIFIED]: {
    value: RESPONSE_STATES.QUALIFIED,
    label: "Зөвшөөрсөн",
    text: "#067647",
    border: "#47CD89",
    icon: "#17B26A",
  },
  [RESPONSE_STATES.UN_QUALIFIED]: {
    value: RESPONSE_STATES.UN_QUALIFIED,
    label: "Татгалзсан",
    text: "#B42318",
    border: "#F97066",
    icon: "#F04438",
  },

  // ------- Proposal states ---------
  [RESPONSE_STATES.SEND_PROPOSAL]: {
    value: RESPONSE_STATES.SEND_PROPOSAL,
    label: "Санал өгсөн",
    text: "#5925DC",
    border: "#9B8AFB",
    icon: "#7A5AF8",
  },
  [RESPONSE_STATES.NOT_SEND_PROPOSAL]: {
    value: RESPONSE_STATES.NOT_SEND_PROPOSAL,
    label: "Санал өгөөгүй",
    text: "#B54708",
    border: "#FDB022",
    icon: "#F79009",
  },

  // ---------- ReProposal states ---------
  // [RESPONSE_STATES.SHORTLISTED]: {
  //   value: RESPONSE_STATES.SHORTLISTED,
  //   label: "Дахин санал",
  //   text: "#5925DC",
  //   border: "#9B8AFB",
  //   icon: "#7A5AF8",
  // },

  [RESPONSE_STATES.SEND_REPROPOSAL]: {
    value: RESPONSE_STATES.SEND_REPROPOSAL,
    label: "Дахин санал өгсөн",
    text: "#5925DC",
    border: "#9B8AFB",
    icon: "#7A5AF8",
  },

  [RESPONSE_STATES.NOT_SEND_REPROPOSAL]: {
    value: RESPONSE_STATES.NOT_SEND_REPROPOSAL,
    label: "Дахин санал өгөөгүй",
    text: "#B54708",
    border: "#FDB022",
    icon: "#F79009",
  },

  // -------- Award states ------------
  [RESPONSE_STATES.AWARDED]: {
    value: RESPONSE_STATES.AWARDED,
    label: "Шалгарсан",
    text: "#067647",
    border: "#47CD89",
    icon: "#17B26A",
  },
  [RESPONSE_STATES.NOT_AWARDED]: {
    value: RESPONSE_STATES.NOT_AWARDED,
    label: "Шалгараагүй",
    text: "#B42318",
    border: "#F97066",
    icon: "#F04438",
  },
};

export const TENDER_METHODS_MAP = new Map([
  ["rfq", "Үнийн санал"],
  ["tender", "Тендер"],
]);

export const TENDER_ANNOUNCE_TYPES_MAP = new Map([
  ["open", "Нээлттэй"],
  ["closed", "Хаалттай"],
]);

export const CURRENCY_OPTIONS = [
  { label: "MNT", value: "mnt" },
  { label: "USD", value: "usd" },
  { label: "CNY", value: "cny" },
];

export const PROCUREMENT_METHOD_LABELS = {
  rfq: "Үнийн санал",
  tender: "Тендер",
};

export const TEMPLATE_TYPE_LABELS = {
  internal: "Дотоод",
  group: "Групп",
};
