import { Button, Card, Input, Form, Divider, Select } from "antd";
import { Uploader2 } from "../../../../../common/components";
import {
  File,
  UserShield,
  Plus,
  Trash,
  Upload as UploadIcon,
  InfoCircle,
} from "../../../../../../assets/icons";

// import DocumentsForm from "../../forms2/DocumentsForm";

export default function EditDocuments({ initialValues, form }) {
  return (
    <Form
      form={form}
      initialValues={initialValues}
      layout="vertical"
      name="documentsInfo"
    >
      <div className="flex flex-col gap-6">
        <Card title={<CardTitle />}>
          <PropertyForm />
        </Card>
        <Card title={<CardTitle2 />}>
          <DocumentsForm />
        </Card>
      </div>
    </Form>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <UserShield className="h-5 w-5" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Өмчлөлийн хэлбэр</div>
    </div>
  );
}

function CardTitle2() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <File className="h-5 w-5" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">
        Баримт бичгийн хуулбар
      </div>
    </div>
  );
}

function PropertyForm() {
  const commonRules = [
    {
      required: true,
      message: "required!",
    },
  ];

  function RemoveIcon({ remove }) {
    return (
      <div
        className="h-8 w-8 rounded-md p-1.5 transition-colors duration-300 ease-linear
      hover:cursor-pointer hover:bg-[#F5F5F5] 
      "
      >
        <Trash className="h-5 w-5" onClick={() => remove()} />
      </div>
    );
  }

  function handleAdd(add) {
    return add();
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

  return (
    <div>
      <div className="flex flex-col gap-y-4">
        <label className="leading-5.5 font-semibold text-[#111111]">
          Эцсийн өмчлөгч
        </label>

        <div className="rounded-md border-l-[6px] border-secondary-blue bg-[#E6EFFD] px-3 py-[5px]">
          <div className="flex gap-2">
            <InfoCircle className="h-5 w-5 text-secondary-blue " />
            <span className="text-[#111111]">
              33%-иас дээш хувьцаа эзэмшигчдийн мэдээллийг оруулна
            </span>
          </div>
        </div>

        <Form.List name={["basicInfo", "shareholders"]} rules={commonRules}>
          {(fields, { add, remove }) => {
            return (
              <div>
                {fields.map(({ name }, index) => {
                  return (
                    <div
                      className="flex items-center gap-x-4"
                      key={index + "name"}
                    >
                      <Form.Item
                        label="Овог"
                        name={[name, "ultimateOwnerSurname"]}
                        rules={commonRules}
                      >
                        <Input />
                      </Form.Item>
                      <Form.Item label="Нэр" required>
                        <div className="flex w-full gap-x-2">
                          <Form.Item
                            noStyle
                            name={[name, "ultimateOwnerName"]}
                            rules={commonRules}
                          >
                            <Input />
                          </Form.Item>
                          {index !== 0 && (
                            <RemoveIcon remove={() => remove(index)} />
                          )}
                        </div>
                      </Form.Item>
                    </div>
                  );
                })}
                {fields.length < 3 && (
                  <Button
                    className="w-full"
                    icon={<Plus className="h-4 w-4" />}
                    type="dashed"
                    onClick={() => handleAdd(add, fields)}
                  >
                    Өмчлөгч нэмэх
                  </Button>
                )}
              </div>
            );
          }}
        </Form.List>

        <Divider className="m-0 border-t-[0.5px] border-[#E8E8E8]" />

        <Form.Item name={["basicInfo", "otherInfo"]} label="Бусад мэдээлэл">
          <Select
            mode="multiple"
            maxTagCount="responsive"
            options={treeData}
            optionRender={(option) => <OptionRender option={option} />} // custom option render
            labelRender={({ title }) => title}
          />
        </Form.Item>
      </div>
    </div>
  );
}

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

function DocumentsForm() {
  return (
    <div>
      <div className="rounded-md border-l-[6px] border-secondary-blue bg-[#E6EFFD] px-3 py-[5px]">
        <div className="flex gap-2">
          <InfoCircle className="h-5 w-5 text-secondary-blue " />
          <span className="text-[#111111]">
            Баримт бичиг тус бүрийг ар өвөргүй өнгөтөөр скандаж нэг pdf файлаар
            оруулна уу.
          </span>
        </div>
      </div>
      <div className="mt-4" />

      <Form.Item label="Улсын бүртгэлийн гэрчилгээ" required>
        <Form.Item
          noStyle
          name={["basicInfo", "certificateOfRegistration"]}
          valuePropName="fileList"
          rules={[
            {
              required: true,
              message: "required!",
            },
          ]}
        >
          <Uploader2 className="flex" multiple>
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>

      <Form.Item label="Тусгай зөвшөөрөл">
        <Form.Item
          noStyle
          name={["basicInfo", "specialPermitInfo"]}
          valuePropName="fileList"
        >
          <Uploader2 className="flex flex-col-reverse" multiple>
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>

      <Form.Item label="Бусад">
        <Form.Item
          noStyle
          name={["basicInfo", "distributorCertificationInfo"]}
          valuePropName="fileList"
        >
          <Uploader2 className="flex flex-col-reverse" multiple>
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>
    </div>
  );
}
