import { InfoCircle } from "../../../../../../assets/icons";
import CustomForm from "../../components/Form";

export default function PropertyInfoForm({ formData, form }) {
  const fields = [
    { type: "title", className: "col-span-12", label: "Эцсийн өмчлөгч" },
    {
      render: () => (
        <div className="col-span-12">
          <div className="rounded-md border-l-[6px] border-secondary-blue bg-[#E6EFFD] px-3 py-[5px]">
            <div className="flex gap-2">
              <InfoCircle className="h-5 w-5 text-secondary-blue " />
              <span className="text-[#111111]">
                33%-иас дээш хувьцаа эзэмшигчдийн мэдээллийг оруулна
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      type: "list",
      name: ["basicInfo", "shareholders"],
      rules: [{ required: true, message: "Өмчлөгч оруулна уу!" }],
      max: 4,
      className: "col-span-12",
      addButtonText: "Өмчлөгч нэмэх",
      children: [
        {
          label: "Овог",
          name: "ultimateOwnerSurname",
          type: "input",
          rules: [{ required: true }],
        },
        {
          label: "Нэр",
          name: "ultimateOwnerName",
          type: "input",
          rules: [{ required: true }],
        },
      ],
    },
    {
      name: ["basicInfo", "otherInfo"],
      label: "Бусад мэдээлэл",
      type: "select",
      mode: "multiple",
      maxTagCount: "responsive",
      options: treeData,
      optionRender: (option) => <OptionRender option={option} />,
      labelRender: ({ title }) => title,
      className: "col-span-12",
    },
  ];

  return (
    <CustomForm
      formData={formData}
      form={form}
      fields={fields}
      name="propertyInfoForm"
    />
  );
}

const treeData = [
  {
    title: "Үндэсний үйлдвэрлэгч",
    label:
      "Монгол Улсын гаралтай түүхий эд, материалаар импортын бүтээгдэхүүнийг орлох бүтээгдэхүүн үйлдвэрлэгч",
    value: "0-0",
    key: "0-0",
  },
  {
    title: "Орон нутгийн компани",
    label:
      "    Орон нутагт харьяалалтай бөгөөд орон нутагтаа үйл ажиллагаа явуулдаг.",
    value: "0-1",
    key: "0-1",
  },
  {
    title: "Хөгжлийн бэрхшээлтэй бизнес эрхлэгч 1",
    label:
      "Компанийн нийт хувьцааны 50 ба түүнээс дээш хувийг хөгжлийн бэрхшээлтэй иргэн эзэмшдэг, бичил болон жижиг дунд үйлдвэрлэл, үйлчилгээний байгууллага.",

    value: "0-2",
    key: "0-2",
  },
  {
    title: "Хөгжлийн бэрхшээлтэй бизнес эрхлэгч 2",
    label:
      "Нийт ажилтны гуравны нэгээс дээш хувь нь хөгжлийн бэрхшээлтэй иргэд ажиллуулдаг, бичил болон жижиг дунд үйлдвэрлэл үйлчилгээний байгууллага​.",
    value: "0-3",
    key: "0-3",
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 1",
    label:
      "Хувьцаа эзэмшигчдийн 50-иас дээш хувь нь эмэгтэй, бичил болон жижиг дунд үйлдвэрлэл, үйлчилгээний байгууллага.",
    value: "0-4",
    key: "0-4",
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 2",
    label:
      "Компанийн удирдах түвшний ажилтны 50-иас дээш хувь нь эмэгтэй, бичил болон жижиг дунд үйлдвэрлэл, үйлчилгээний байгууллага.",
    value: "0-5",
    key: "0-5",
  },
  {
    title: "Эмэгтэй бизнес эрхлэгч 3",
    label:
      "   Компанийн нийт ажилтны 50-иас дээш хувь нь эмэгтэй, бичил болон жижиг дунд үйлдвэрлэл, үйлчилгээний байгууллага.",
    value: "0-6",
    key: "0-6",
  },
];

function OptionRender({ option }) {
  return (
    <div className="cursor-pointer rounded-lg px-1.5 py-1">
      <div className="flex flex-col gap-0.5">
        <label className="text-xs font-semibold leading-5 text-[#111111]">
          {option.data.title}
        </label>
        <span className="text-wrap text-xs leading-5 text-[#616161]">
          {option.data.label}
        </span>
      </div>
    </div>
  );
}
