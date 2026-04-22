// Tender requirements source of truth config
export const REQUIREMENT_ITEMS = [
  {
    key: "registered_vat",
    label: "МУ-ын Хуулийн этгээдийн бүртгэлийн газар бүртгэлтэй;",
  },
  {
    key: "legal_vat",
    label: "НӨАТ төлөгч байх;",
  },
  {
    key: "individual_vat",
    label: "Хувь хүн бол НӨАТ төлөгч эсхүл и-баримт шивдэг байх;",
  },
  {
    key: "experience_years",
    label:
      "Зарласан чиглэлээр сүүлийн {{yearOfExperience}} жил тогтвортой үйл ажиллагаа явуулсан туршлагатай байх;",
    hasInput: true,
    inputConfig: {
      token: "{{yearOfExperience}}",
      name: "yearOfExperience",
      type: "number",
      placeholder: "1",
    },
  },
  {
    key: "vehicle",
    label:
      "Ажлын даалгаварт тохирох хүний нөөц, машин тоног төхөөрөмж, материалын нөөцтэй байх;",
  },
  {
    key: "distributor",
    label:
      "Хүчин төгөлдөр албан ёсны дистрибютерийн гэрчилгээтэй байх (Миний мэдээлэл – Нэмэлт баримт бичиг хэсэгт оруулах);",
  },
  {
    key: "valid_permission",
    label:
      "Хүчин төгөлдөр тусгай зөвшөөрөлтэй байх үүнд {{valid_permissions}} (Миний мэдээлэл – Тусгай зөвшөөрөл хэсэгт оруулах)",
    hasInput: true,
    inputConfig: {
      token: "{{valid_permissions}}",
      name: "valid_permissions",
      type: "text",
      placeholder: "зөвшөөрөл",
    },
  },
  {
    key: "no_debt",
    label: "Татварын өр төлбөргүй, шүүхийн маргаангүй байх;",
  },

  {
    key: "contract",
    label: "Гэрээний үүргээ биелүүлээгүй, ноцтой зөрчиж байсан түүхгүй байх.",
    isLast: true,
  },
];

export const DELIVERY_KINDS = [
  {
    value: "commodity",
    label: "Бараа",
  },
  {
    value: "service",
    label: "Ажил үйлчилгээ",
  },
];
