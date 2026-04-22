import {
  Card,
  Form,
  Input,
  DatePicker,
  Select,
  Radio,
  Button,
  message,
} from "antd";
import {
  Plus,
  UserIcon,
  Calendar,
  Upload as UploadIcon,
  Trash,
} from "../../../../../../assets/icons";
import ProfilePicture from "../ProfilePicture";
import dayjs from "dayjs";
import { CopyClipboard, Uploader2 } from "../../../../../common/components";
import { aimagMapObject, aimagData } from "../../constants";
import { InputNumber } from "antd";
import useStyle from "../../../../../common/hooks/useStyle";

const EighteenYearsAgo = dayjs().subtract(18, "year"); // get the date 18 years ago
const disabledDate = (current) => {
  return current && current > EighteenYearsAgo;
};

export default function EditBasicInfo({ form, initialValues }) {
  const commonRules = [
    {
      required: true,
    },
  ];

  const { styles } = useStyle();

  return (
    <Card title={<CardTitle />}>
      <Form
        validateMessages={{
          required: "${label} оруулна уу!",
        }}
        layout="vertical"
        initialValues={initialValues}
        name="basicInfo"
        form={form}
      >
        <ProfilePicture data={initialValues} />

        <div className="m-0 mt-4 border-b-[0.5px] bg-[#E8E8E8]" />
        <div className="mt-4 grid grid-cols-12 gap-x-4">
          <div className="col-span-4 ">
            <Form.Item
              label="Регистрийн дугаар"
              name={["basicInfo", "registrationNumber"]}
            >
              <Input
                disabled
                suffix={
                  <CopyClipboard
                    text={initialValues.basicInfo.registrationNumber}
                    tooltipCopy="Хуулах"
                    tooltipCopied="Хуулсан"
                  />
                }
              />
            </Form.Item>
          </div>
          <div className="col-span-4">
            <Form.Item
              label="Ургийн овог"
              name={["basicInfo", "familyName"]}
              rules={[
                ...commonRules,
                {
                  pattern: /^[\u0400-\u04FF\s]+$/,
                  message: "Зөвхөн кирилл үсэг оруулна уу.",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="col-span-4">
            <Form.Item
              label="Овог"
              name={["basicInfo", "surname"]}
              rules={[
                ...commonRules,
                {
                  pattern: /^[\u0400-\u04FF\s-]+$/,
                  message: "Зөвхөн кирилл үсэг оруулна уу.",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="col-span-4 ">
            <Form.Item
              label="Нэр"
              name={["basicInfo", "firstname"]}
              rules={[
                ...commonRules,
                {
                  pattern: /^[\u0400-\u04FF\s-]+$/,
                  message: "Зөвхөн кирилл үсэг оруулна уу.",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="col-span-4 ">
            <Form.Item
              label="Төрсөн огноо"
              name={["basicInfo", "dateOfBirth"]}
              getValueProps={(value) => ({
                value: value ? dayjs(value) : null,
              })}
              rules={commonRules}
            >
              <DatePicker
                format="YYYY-MM-DD"
                placeholder="Огноо сонгоно уу"
                suffixIcon={<Calendar className="h-4 w-4 text-[#000000]" />}
                disabledDate={disabledDate}
              />
            </Form.Item>
          </div>
          <div className="col-span-4 ">
            <Form.Item
              label="Хүйс"
              name={["basicInfo", "gender"]}
              rules={commonRules}
            >
              <Select
                options={[
                  {
                    label: "Эрэгтэй",
                    value: "man",
                  },
                  {
                    label: "Эмэгтэй",
                    value: "woman",
                  },
                ]}
              />
            </Form.Item>
          </div>
          <div className="col-span-4 ">
            {/* <Form.Item
              label="Хөгжлийн бэрхшээлтэй эсэх"
              name={["basicInfo", "soleTraderWithDisability"]}
              getValueProps={(value) => ({
                value: value ? true : false,
              })}
            >
              <Radio.Group buttonStyle="" optionType="button" block>
                <Radio value={true}>Тийм</Radio>
                <Radio value={false}>Үгүй</Radio>
              </Radio.Group>
            </Form.Item> */}
            <Form.Item label="Хөгжлийн бэрхшээлтэй эсэх" required>
              <div className={styles.customRadio}>
                <Form.Item
                  name={["basicInfo", "soleTraderWithDisability"]}
                  getValueProps={(value) => ({ value: value ? true : false })}
                  noStyle
                >
                  <Radio.Group block className="flex gap-2">
                    <Radio
                      className="flex h-8 flex-row-reverse items-center justify-between rounded-md border pr-2"
                      value={true}
                    >
                      <div className="mr-auto block w-full text-[#111111E5] ">
                        Тийм
                      </div>
                    </Radio>
                    <Radio
                      className="flex h-8 flex-row-reverse items-center justify-between rounded-md border px-2"
                      value={false}
                    >
                      <span className="w-full text-[#111111E5] ">Үгүй</span>
                    </Radio>
                  </Radio.Group>
                </Form.Item>
              </div>
            </Form.Item>
          </div>
        </div>
        <div className="m-0 border-b-[0.5px] bg-[#E8E8E8]" />
        <div className="mt-4 flex flex-col gap-y-4">
          <div className="text-sm font-semibold text-[#111111E5]">
            Иргэний үнэмлэх
          </div>
          <div className="flex w-full justify-between gap-x-6">
            <Form.Item label="Нүүр тал хавсаргах" required>
              <Form.Item
                noStyle
                name={["basicInfo", "identityCardFace"]}
                valuePropName="fileList"
                rules={[
                  {
                    required: true,
                    message: "Зураг оруулна уу",
                  },
                ]}
              >
                <Uploader2 className="flex flex-col-reverse">
                  <Button icon={<UploadIcon className="h-4 w-4" />}>
                    Upload
                  </Button>
                </Uploader2>
              </Form.Item>
            </Form.Item>

            <Form.Item label="Ар тал хавсаргах" required>
              <Form.Item
                noStyle
                name={["basicInfo", "identityCardBack"]}
                valuePropName="fileList"
                rules={[
                  {
                    required: true,
                    message: "Зураг оруулна уу",
                  },
                ]}
              >
                <Uploader2 className="flex flex-col-reverse">
                  <Button icon={<UploadIcon className="h-4 w-4" />}>
                    Upload
                  </Button>
                </Uploader2>
              </Form.Item>
            </Form.Item>
          </div>
        </div>

        <div className="m-0 border-b-[0.5px] bg-[#E8E8E8]" />
        <div className="mt-4 flex flex-col gap-y-4">
          <div className="text-sm font-semibold text-[#111111E5]">
            Холбоо барих мэдээлэл
          </div>

          <Form.List name={["contactInfo", "phoneNumbers"]}>
            {(fields, { add, remove }) => {
              function handleAdd(add, fields) {
                if (fields.length > 2) {
                  return message.error("Хамгийн ихдээ 3 дугаар байна!");
                }
                return add();
              }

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

              return (
                <div className="grid grid-cols-3 gap-x-4">
                  {fields.map(({ name }, index) => {
                    return (
                      <div className="col-span-1 flex gap-x-4" key={index}>
                        <Form.Item
                          label={`Утасны дугаар ${index !== 0 ? index + 1 : ""}`}
                        >
                          <div className="flex gap-x-4">
                            <Form.Item
                              noStyle
                              name={[name]}
                              rules={[
                                {
                                  required: true,
                                  message: "Утасны дугаар оруулна уу",
                                },
                              ]}
                              normalize={(value) => value?.toString()} // Ensure the value contains only digits
                            >
                              <InputNumber
                                className="w-full"
                                maxLength={8}
                                parser={(value) => value?.replace(/[^\d]/g, "")} // Only allow digits
                                onKeyDown={(event) => {
                                  const allowedKeys = [
                                    "Backspace",
                                    "ArrowRight",
                                    "ArrowLeft",
                                    "Tab", // Allow Tab key
                                  ];

                                  if (
                                    !/[0-9]/.test(event.key) && // Allow numeric keys
                                    !allowedKeys.includes(event.key) && // Allow specified keys
                                    !(event.key === "Tab" && event.shiftKey) // Allow Shift+Tab
                                  ) {
                                    event.preventDefault(); // Prevent other non-numeric characters
                                  }
                                }}
                              />
                            </Form.Item>
                            {index !== 0 && (
                              <RemoveIcon remove={() => remove(index)} />
                            )}
                          </div>
                        </Form.Item>
                      </div>
                    );
                  })}
                  {fields.length !== 3 && (
                    <div className="col-span-1">
                      <Form.Item label=" ">
                        <Button
                          className="w-full"
                          icon={<Plus className="h-4 w-4" />}
                          type="dashed"
                          onClick={() => handleAdd(add, fields)}
                        >
                          Нэмэх
                        </Button>
                      </Form.Item>
                    </div>
                  )}
                </div>
              );
            }}
          </Form.List>

          <Form.List name={["contactInfo", "emails"]}>
            {(fields, { add, remove }) => {
              function handleAdd(add, fields) {
                if (fields.length > 2) {
                  return message.error("Хамгийн ихдээ 3 дугаар байна!");
                }
                return add();
              }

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

              return (
                <div className="grid grid-cols-3 gap-x-4">
                  {fields.map(({ name }, index) => {
                    return (
                      <div className="col-span-1 flex gap-x-4" key={index}>
                        <Form.Item
                          label={`Имэйл хаяг ${index !== 0 ? index + 1 : ""}`}
                        >
                          <div className="flex gap-x-4">
                            <Form.Item
                              name={[name]}
                              rules={[
                                {
                                  required: true,
                                  type: "email",
                                  message:
                                    "Та имэйлээ зөв оруулсан эсэхээ шалгана уу.",
                                },
                              ]}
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
                  {fields.length !== 3 && (
                    <div className="col-span-1">
                      <Form.Item label=" ">
                        <Button
                          className="w-full"
                          icon={<Plus className="h-4 w-4" />}
                          type="dashed"
                          onClick={() => handleAdd(add, fields)}
                        >
                          Нэмэх
                        </Button>
                      </Form.Item>
                    </div>
                  )}
                </div>
              );
            }}
          </Form.List>
        </div>

        <div className="m-0 border-b-[0.5px] bg-[#E8E8E8]" />
        <div className="mt-4 flex flex-col gap-y-4">
          <div className="text-sm font-semibold text-[#111111E5]">
            Хаягийн мэдээлэл
          </div>
          <div className="flex gap-x-4">
            <Form.Item
              required
              label="Аймаг / Хот"
              name={["contactInfo", "addressInfo", "city"]}
              getValueProps={(value) => ({
                value: aimagMapObject[value],
              })}
              rules={commonRules}
            >
              <Select options={aimagData} />
            </Form.Item>
            <Form.Item
              required
              label="Сум / Дүүрэг"
              name={["contactInfo", "addressInfo", "district"]}
              rules={[
                ...commonRules,
                {
                  pattern: /^[\u0400-\u04FF\s-]+$/,
                  message: "Зөвхөн кирилл үсэг оруулна уу.",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              required
              label="Баг / Хороо"
              name={["contactInfo", "addressInfo", "khoroo"]}
              rules={[
                ...commonRules,
                {
                  pattern: /^[\u0400-\u04FF\s\d-]+$/,
                  message: "Зөвхөн кирилл үсэг оруулна уу.",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            required
            label="Барилга, давхар, тоот"
            name={["contactInfo", "addressInfo", "apartment"]}
            rules={commonRules}
          >
            <Input />
          </Form.Item>
        </div>
      </Form>
    </Card>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <UserIcon className="h-5 w-5 text-secondary-blue" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Үндсэн мэдээлэл</div>
    </div>
  );
}
