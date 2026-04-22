import CustomForm from "../../components/Form";
import {
  aimagData,
  aimagMapObject,
  commonaltyData,
  commonaltyMapObject,
} from "../../constants";
import {
  requiredRules,
  englishRules,
  cyrillicRules,
  cyrillicAndNumberRules,
  numberRules,
} from "../../components/FormRules";

export default function BasicInfoForm({ formData, form }) {
  return (
    <CustomForm
      form={form}
      formData={formData}
      fields={fields}
      name="basicInfoForm"
    />
  );
}

const fields = [
  {
    name: ["basicInfo", "registrationNumber"],
    hidden: true,
  },
  {
    name: ["basicInfo", "mnName"],
    hidden: true,
  },
  {
    name: ["basicInfo", "enName"],
    label: "Хуулийн этгээдийн нэр (Англи)",
    type: "input",
    rules: [requiredRules, englishRules],
    className: "col-span-12",
  },
  {
    name: ["basicInfo", "commonaltyKind"],
    label: "Хуулийн этгээдийн хэлбэр",
    type: "select",
    rules: [requiredRules],
    getValueProps: (value) => ({
      value: value && commonaltyMapObject[value],
    }),
    options: commonaltyData,
    className: "col-span-6",
  },
  {
    name: ["basicInfo", "totalNumberOfEmployees"],
    label: "Үндсэн ажилтны тоо",
    type: "number",
    rules: [numberRules],
    className: "col-span-6 w-full",
  },
  {
    type: "divider",
    className: "col-span-12",
  },
  { type: "title", className: "col-span-12", label: "Хаягийн мэдээлэл" },
  {
    name: ["contactInfo", "addressInfo", "city"],
    label: "Аймаг / Хот",
    type: "select",
    rules: [requiredRules],
    getValueProps: (value) => ({ value: aimagMapObject[value] }),
    options: aimagData,
    className: "col-span-4",
  },
  {
    name: ["contactInfo", "addressInfo", "district"],
    label: "Сум / Дүүрэг",
    type: "input",
    rules: [requiredRules, cyrillicRules],
    className: "col-span-4",
  },
  {
    name: ["contactInfo", "addressInfo", "khoroo"],
    label: "Баг / Хороо",
    type: "input",
    rules: [requiredRules, cyrillicAndNumberRules],
    className: "col-span-4",
  },
  {
    name: ["contactInfo", "addressInfo", "apartment"],
    label: "Дэлгэрэнгүй хаяг",
    type: "input",
    rules: [requiredRules],
    className: "col-span-12",
  },
];
