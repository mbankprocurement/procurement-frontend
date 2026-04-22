import { Badge } from "antd";

const procurementMethod = [
  {
    label: "Тендер",
    value: "tender",
  },
  {
    label: "Үнийн санал",
    value: "rfq",
  },
];

const tenderStatus = {
  canceled: { text: "Цуцалсан", color: "#606060" },
  closed: { text: "Хаасан", color: "#606060" },
  open: { text: "Идэвхтэй", color: "rgb(126,181,75)" },
  registerClosed: { text: "Бүртгэл хаасан", color: "#606060" },
  awarded: { text: "Хаасан", color: "#606060" },
  draft: { text: "Ноорог", color: "#808080" },
  create: { text: "Хүлээгдэж байна", color: "#808080" },
};

export const tenderStatusOptions = [
  {
    label: "Идэвхтэй",
    value: "open",
  },
  {
    label: "Бүртгэл хаасан",
    value: "registerClosed",
  },
  {
    label: "Хаасан",
    value: "closed",
  },
  {
    label: "Цуцалсан",
    value: "canceled",
  },
];

export const tenderResponseOptions = [
  {
    label: "Шалгарсан",
    value: "awarded",
  },
  {
    label: "Шалгараагүй",
    value: "notAwarded",
  },
];

const announceType = [
  {
    value: "closed",
    label: "Хаалттай",
  },
  {
    value: "open",
    label: "Нээлттэй",
  },
];

const actions = {
  "/announce": "Дэлгэрэнгүй",
  "/planned": "Засах",
};

const tenderTitles = {
  "/planned": "Төлөвлөсөн зар",
  "/announce": "Идэвхтэй зар",
  "/procurement-history": "Түүх",
  "/assess": "Үнэлгээ хийж байгаа",
  "/register-closed": "Бүртгэл хаасан",
};

const tenderType = {
  rfq: "Үнийн санал",
  tender: "Тендер",
};

const TENDER_TYPES = {
  rfq: "Үнийн санал",
  tender: "Тендер",
};

const tenderAnnounceType = {
  open: "Нээлттэй",
  closed: "Хаалттай",
};

const TENDER_ANNOUNCE_TYPES = {
  open: "Нээлттэй",
  closed: "Хаалттай",
};

const TENDER_ANNOUNCE_TYPE_OPTIONS = [
  {
    value: "closed",
    label: "Хаалттай",
  },
  {
    value: "open",
    label: "Нээлттэй",
  },
];

const PROCUREMENT_METHODS = [
  {
    label: "Тендер",
    value: "tender",
  },
  {
    label: "Үнийн санал",
    value: "rfq",
  },
];

const eoiProductsColumns = {
  document: "Бүрдүүлэх бичиг баримт",
  documentFileName: "Document file name",
  notes: "Нийлүүлэгчийн тайлбар",
};

const titlesMap = {
  planned: "Төлөвлөсөн зар",
  active: "Идэвхтэй зар",
  registerClosed: "Бүртгэл хаасан",
  closed: "Үнэлгээ хийж байгаа",
  history: "Түүх",
};

const typeMapForQuery = {
  planned: "create",
  active: "open",
  registerClosed: "registerClosed",
  closed: "closed",
  history: "awarded",
};

const RadioOptions = (countMine, countGroup) => {
  return [
    {
      label: (
        <div className="flex items-center gap-2">
          Миний
          <Badge color="#1677ff" count={countMine} overflowCount={10000} />
        </div>
      ),
      value: "mine",
    },
    {
      label: (
        <div className="flex items-center gap-2">
          Групп
          <Badge color="#1677ff" count={countGroup} overflowCount={10000} />
        </div>
      ),
      value: "group",
    },
  ];
};
const fieldMap = {
  accessOfficerEmail: "email",
  accessOfficerPhone: "phoneNumber",
  accessOfficerRole: "position",
};

const initialValues = {
  common: `<p>Захиалагч эрх бүхий аж ахуйн нэгж, хувь хүнийг [худалдан авалтын нэр] үнийн санал ирүүлэхийг урьж байна.</p>
  <p>Бараа нийлүүлэх | ажил гүйцэтгэх байршил: Тодорхой бичих</p>
  <p>Бараа нийлүүлэх | ажил гүйцэтгэх хугацаа: Тодорхой бичих</p>
  <p>Захиалагч шалгарсан нэг|хоёр нийлүүлэгчтэй нэг|хоёр жилийн хугацаатай гэрээ байгуулан хамтран ажиллана.</p>
  `,
  requirement: `<p>Нийлүүлэгч дор дурдсан шаардлагыг бүрэн хангасан байна.
  Үүнд:</p><ol>
  <li>МУ-ын Хуулийн этгээдийн бүртгэлийн газар бүртгэлтэй,НӨАТ төлөгч байх;</li>
  <li>Хувь хүн бол НӨАТ төлөгч эсхүл и-баримт шивдэг байх;</li>
  <li>Зарласан чиглэлээр сүүлийн …. жил тогтвортой үйл ажиллагаа явуулсан туршлагатай байх;</li>
  <li>Хүчин төгөлдөр тусгай зөвшөөрөлтэй байх үүнд …………. (порталын Миний мэдээлэл – Тусгай зөвшөөрөл хэсэгт оруулах)</li>
  <li>Хүчин төгөлдөр албан ёсны дистрибютерийн гэрчилгээтэй байх (порталын Миний мэдээлэл – Нэмэлт баримт бичиг хэсэгт оруулах)</li>
  <li>Татварын өр төлбөргүй, шүүхийн маргаангүй байх;</li>
  </ol>`,
  buyerDocs: [
    { name: "Үнийн саналын маягт", description: "", file: [] },
    { name: "Баримт бичгийн маягтууд", description: "", file: [] },
  ],
  supplierDocs: [
    {
      name: "Үнийн санал (албан тоот)",
      description:
        "Компанийн албан тоот дээр бэлдэж эрх бүхий этгээд гарын үсэг зурж баталгаажуулсан байх",
      isRequired: true,
    },
    {
      name: "Үнийн санал (эксэл файл)",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      name: "Техникийн санал",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      name: "Ижил төстэй ажлын туршлагын мэдээлэл",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      name: "Санхүүгийн тайлан",
      description: "2022, 2023 оны жилийн эцсийн санхүүгийн тайлан",
      isRequired: true,
    },
  ],
};
const tendersCommonInitialValues = {
  common: `<div>Захиалагч шаардлага хангасан нийлүүлэгчийг энэхүү худалдан авалтад оролцохыг урьж байна.</div>`,
  yearOfExperience: 1,
  buyerDocs: [
    {
      key: 1,
      name: "Үнийн саналын маягт",
      description: "",
      file: [],
    },
    { key: 2, name: "Баримт бичгийн маягтууд", description: "", file: [] },
  ],
  supplierDocs: [
    {
      key: 1,
      name: "Үнийн санал (албан тоот)",
      description:
        "Компанийн албан тоот дээр бэлдэж эрх бүхий этгээд гарын үсэг зурж баталгаажуулсан байх",
      isRequired: true,
    },
    {
      key: 2,
      name: "Үнийн санал (эксэл файл)",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      key: 3,
      name: "Техникийн санал",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      key: 4,
      name: "Ижил төстэй ажлын туршлагын мэдээлэл",
      description: "Маягтын дагуу бөглөсөн файл",
      isRequired: true,
    },
    {
      key: 5,
      name: "Санхүүгийн тайлан",
      description: "Сүүлийн 1 жилийн санхүүгийн тайлан",
      isRequired: true,
    },
  ],
  procurementMethod: "rfq",
  announceType: "open",
  hideContactInfo: false,
};

export const TENDER_STATS = {
  OPEN: "open",
  REGISTER_CLOSED: "registerClosed",
  CLOSED: "closed",
  AWARDED: "awarded",
  ALL: "all",
  CREATE: "create",
  CANCELED: "canceled",
};

const TENDER_STATS_VALUES = {
  CREATE: "create",
  OPEN: "open",
  REGISTER_CLOSED: "registerClosed",
  CLOSED: "closed",
  AWARDED: "awarded",
  CANCELED: "canceled",
  ALL: "all",
};

const TENDER_STATS_LABELS = {
  CREATE: "Төлөвлөсөн",
  OPEN: "Идэвхтэй",
  REGISTER_CLOSED: "Бүртгэл хаасан",
  CLOSED: "Үнэлгээ хийж байгаа",
  AWARDED: "Түүх",
  CANCELED: "Цуцалсан",
};

export const TENDER_STATS_DICT = {
  CREATE: {
    value: [TENDER_STATS_VALUES.CREATE],
    label: [TENDER_STATS_LABELS.CREATE],
  },
  OPEN: {
    value: [TENDER_STATS_VALUES.OPEN],
    label: [TENDER_STATS_LABELS.OPEN],
  },
  REGISTER_CLOSED: {
    value: [TENDER_STATS_VALUES.REGISTER_CLOSED],
    label: [TENDER_STATS_LABELS.REGISTER_CLOSED],
  },
  CLOSED: {
    value: [TENDER_STATS_VALUES.CLOSED],
    label: [TENDER_STATS_LABELS.CLOSED],
  },
  AWARDED: {
    value: [TENDER_STATS_VALUES.AWARDED],
    label: [TENDER_STATS_LABELS.AWARDED],
  },
  CANCELED: {
    value: [TENDER_STATS_VALUES.CANCELED],
    label: [TENDER_STATS_LABELS.CANCELED],
  },
};

export {
  fieldMap,
  typeMapForQuery,
  RadioOptions,
  titlesMap,
  procurementMethod,
  announceType,
  tenderTitles,
  tenderType,
  actions,
  eoiProductsColumns,
  tenderStatus,
  tenderAnnounceType,
  initialValues,
  TENDER_TYPES,
  TENDER_ANNOUNCE_TYPES,
  TENDER_ANNOUNCE_TYPE_OPTIONS,
  PROCUREMENT_METHODS,
  tendersCommonInitialValues,
};
