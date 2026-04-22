import { Form, Input, Divider, Select, DatePicker, Button } from "antd";
import { aimagData, aimagMapObject, districtMapObject } from "../../constants";
import dayjs from "dayjs";
import { Radio } from "antd";
import { Calendar, Plus, Trash } from "../../../../../../assets/icons";
import { message } from "antd";
import useStyle from "../../../../../common/hooks/useStyle";

const EighteenYearsAgo = dayjs().subtract(18, "year"); // get the date 18 years ago
const disabledDate = (current) => {
  return current && current > EighteenYearsAgo;
};

export default function BasicInfoForm({ formData, form }) {
  const commonRules = [
    {
      required: true,
    },
  ];

  const { styles } = useStyle();

  return (
    <Form
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      layout="vertical"
      initialValues={formData}
      form={form}
      name="basicInfoForm"
    >
      <Form.Item noStyle name={["basicInfo", "registrationNumber"]} />
      <div className="flex flex-col">
        <div className="flex gap-4">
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
        <div className="flex gap-4">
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
          <Form.Item
            label="Төрсөн огноо"
            name={["basicInfo", "dateOfBirth"]}
            getValueProps={(value) => ({
              value: value ? dayjs(value) : null,
            })}
            rules={commonRules}
          >
            <DatePicker
              disabled={formData.qualificationInfo === "confirmed"}
              format="YYYY-MM-DD"
              placeholder="Огноо сонгоно уу"
              suffixIcon={<Calendar className="h-4 w-4 text-[#000000]" />}
              disabledDate={disabledDate}
            />
          </Form.Item>
        </div>
        <div className="flex gap-4">
          <Form.Item
            rules={commonRules}
            label="Хүйс"
            name={["basicInfo", "gender"]}
          >
            <Select
              disabled={formData.qualificationInfo === "confirmed"}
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
        <Divider className="m-0 bg-[#E8E8E8]" />
        <div className="my-4">
          <label className="font-semibold">Холбоо барих мэдээлэл</label>
        </div>

        <Form.List name={["contactInfo", "phoneNumbers"]} rules={commonRules}>
          {(fields, { add, remove }) => {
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

            function handleAdd(add, fields) {
              if (fields.length > 2) {
                return message.error("Хамгийн ихдээ 3 дугаар байна!");
              }
              return add();
            }
            return (
              <div className="grid grid-cols-2 gap-x-4">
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
                          >
                            <Input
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

        <div className="h-4" />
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
                <div className="h-8 w-8 rounded-md p-1.5 transition-colors duration-300 ease-linear hover:cursor-pointer hover:bg-[#F5F5F5]">
                  <Trash className="h-5 w-5" onClick={() => remove()} />
                </div>
              );
            }

            return (
              <div className="grid grid-cols-2 gap-x-4">
                {fields.map(({ name }, index) => {
                  return (
                    <div className="col-span-1 flex gap-x-4" key={index}>
                      <Form.Item
                        label={`Имэйл хаяг ${index !== 0 ? index + 1 : ""}`}
                      >
                        <div className="flex gap-x-4">
                          <Form.Item
                            noStyle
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

        <div className="my-4">
          <label className="font-semibold">Хаягийн мэдээлэл</label>
        </div>

        <div className="flex gap-4">
          <Form.Item
            required
            rules={commonRules}
            label="Аймаг / Хот"
            name={["contactInfo", "addressInfo", "city"]}
            getValueProps={(value) => ({ value: aimagMapObject[value] })}
          >
            <Select options={aimagData} />
          </Form.Item>
          <Form.Item
            required
            rules={[...commonRules]}
            label="Сум / Дүүрэг"
            name={["contactInfo", "addressInfo", "district"]}
            getValueProps={(value) => ({
              value: districtMapObject[value]
                ? districtMapObject[value]
                : (value ?? ""),
            })}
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
          rules={commonRules}
          className="mb-0"
          label="Дэлгэрэнгүй хаяг"
          name={["contactInfo", "addressInfo", "apartment"]}
        >
          <Input />
        </Form.Item>
      </div>
    </Form>
  );
}
