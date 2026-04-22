import dayjs from "dayjs";

export const MODAL_KEYS = {
  DRAWER_MODAL: "drawerModal",
  AWARD_MODAL: "awardModal",
  CONFIRMATION_MODAL: "confirmationModal",
  FORFEIT_MODAL: "forfeitModal",
};

export const PROPOSAL_TYPES = {
  INVITATION: "invitation",
  PROPOSAL: "proposal",
};

export const DEFAULT_REPROPOSAL_FORM_VALUES = {
  showRfq: true,
  period: {
    startDate: dayjs(),
  },
  rfqType: "unitPrice",
  rfq: [{ key: 0, Валют: "mnt" }],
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
  ],
  invitationLetter:
    "Уг зарын хүрээнд Захиалагч нэмэлт мэдээллийг хүргүүлж байна. Та мэдээлэлтэй танилцаад саналаа ирүүлнэ үү.",
};
