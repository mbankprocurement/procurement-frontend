import { FIELD_KEYS } from "../create-tender/constants";

export const DEFAULT_CREATE_TENDER_VALUES = {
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
  showRfq: true,
  rfqType: "unitPrice",
  rfq: [{ key: 0, [FIELD_KEYS.CURRENCY]: "mnt" }],
  delivery: {
    manualLocations: [""],
    locations: [null],
    locationType: "selected",
  },
};
