import { Card, Form, Select, Input, Table, Button, InputNumber } from "antd";
import { CopyClipboard } from "../../../../../common/components";
import ProfilePicture from "../ProfilePicture";
import {
  commonaltyMapObject,
  aimagData,
  aimagMapObject,
  commonaltyData,
} from "../../constants";
import { Star, Plus, Trash, UserIcon } from "../../../../../../assets/icons";

import { v4 as uuidv4 } from "uuid";
import { cn } from "../../../../../../lib/utils";

export default function EditBasicInfo({ initialValues, form, ...props }) {
  const commonRules = [
    {
      required: true,
    },
  ];

  return (
    <Form
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      layout="vertical"
      initialValues={initialValues}
      name="basicInfo"
      form={form}
    >
      <div>
        <Card title={<CardTitle />}>
          <div className="flex flex-col gap-y-2">
            <label className="text-sm text-[#11111199]">
              Байгууллагын лого
            </label>
            <ProfilePicture data={initialValues} />
          </div>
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
                label="Хуулийн этгээдийн нэр"
                name={["basicInfo", "mnName"]}
              >
                <Input disabled />
              </Form.Item>
            </div>

            <div className="col-span-4">
              <Form.Item
                label="НӨАТ төлөгч"
                name={["basicInfo", "isVatPayer"]}
                getValueProps={(value) => ({
                  value: value ? "Тийм" : "Үгүй",
                })}
              >
                <Input disabled />
              </Form.Item>
            </div>
            <div className="col-span-4">
              <Form.Item
                label="Хуулийн этгээдийн нэр (Англи)"
                name={["basicInfo", "enName"]}
                rules={[
                  ...commonRules,

                  {
                    pattern: /^[A-Za-z0-9-\s]+$/,
                    message: "Зөвхөн Англи үсэг оруулна уу",
                  },
                ]}
              >
                <Input />
              </Form.Item>
            </div>
            <div className="col-span-4">
              <Form.Item
                required
                rules={commonRules}
                label="Хуулийн этгээдийн хэлбэр"
                name={["basicInfo", "commonaltyKind"]}
                getValueProps={(value) => ({
                  value: value && commonaltyMapObject[value],
                })}
              >
                <Select options={commonaltyData} />
              </Form.Item>
            </div>

            <div className="col-span-4">
              <Form.Item
                label="Үндсэн ажилтны тоо"
                name={["basicInfo", "totalNumberOfEmployees"]}
                rules={commonRules}
                normalize={(value) => parseInt(value)}
              >
                <InputNumber
                  className="w-full"
                  parser={(value) => value?.replace(/[^\d]/g, "")} // Only allow digits
                  formatter={(value) =>
                    value
                      ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                      : ""
                  }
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
            </div>
            <div className="col-span-12 m-0 mt-4 border-b-[0.5px] bg-[#E8E8E8]" />
          </div>

          <div className="mt-4 flex flex-col gap-y-0">
            <div className="text-sm font-semibold text-[#111111E5]">
              Хаягийн мэдээлэл
            </div>
            <div className="mt-4 flex gap-x-4">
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
                    pattern: /^[\u0400-\u04FF0-9\s-]+$/,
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
        </Card>
        <Card className="mt-6">
          <div className="flex flex-col gap-y-0">
            <div className="text-sm font-semibold text-[#111111E5]">
              Холбоо барих
            </div>
            <ContactInfo formData={initialValues} form={form} {...props} />
          </div>
        </Card>
      </div>
    </Form>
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

function ContactInfo({ infos, setInfos }) {
  const addRow = () => {
    const newRow = {
      key: uuidv4(),
      role: "",
      name: "",
      phoneNumber: "",
      email: "",
    };
    const updatedInfos = [...infos, newRow];
    setInfos(updatedInfos);
  };

  const deleteRow = (key) => {
    const updatedInfos = infos.filter((item) => item.key !== key);
    setInfos(updatedInfos);
  };

  const commonRules = [
    {
      required: true,
      message: "Талбар оруулна уу!",
    },
  ];

  const columns = [
    {
      title: "Албан тушаал",
      render: (_, __, index) => {
        let name = ["contactInfo", "ceoInfo", "role"];
        if (index !== 0) {
          name = ["contactInfo", "responsibleOfficersInfo", index - 1, "role"];
        }

        return (
          <Form.Item
            name={name}
            className="my-1"
            rules={[
              ...commonRules,
              {
                pattern: /^[\u0400-\u04FF\s-]+$/,
                message: "Зөвхөн кирилл үсэг оруулна уу.",
              },
            ]}
            initialValue={index === 0 ? "Гүйцэтгэх захирал" : ""}
          >
            <Input disabled={index === 0} />
          </Form.Item>
        );
      },
    },
    {
      title: "Овог",
      render: (_, __, index) => {
        let name = ["contactInfo", "ceoInfo", "surname"];
        if (index !== 0) {
          name = [
            "contactInfo",
            "responsibleOfficersInfo",
            index - 1,
            "surname",
          ];
        }

        return (
          <Form.Item
            name={name}
            className="my-1"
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
        );
      },
    },
    {
      title: "Нэр",
      render: (_, __, index) => {
        let name = ["contactInfo", "ceoInfo", "name"];
        if (index !== 0) {
          name = ["contactInfo", "responsibleOfficersInfo", index - 1, "name"];
        }

        return (
          <Form.Item
            name={name}
            className="my-1"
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
        );
      },
    },
    {
      title: "Утасны дугаар",
      render: (_, __, index) => {
        let name = ["contactInfo", "ceoInfo", "phoneNumber"];
        if (index !== 0) {
          name = [
            "contactInfo",
            "responsibleOfficersInfo",
            index - 1,
            "phoneNumber",
          ];
        }
        return (
          <Form.Item
            name={name}
            className="my-1"
            rules={[...commonRules]}
            normalize={(value) => value?.toString()}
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
        );
      },
    },
    {
      title: "Имэйл хаяг",
      render: (_, __, index) => {
        let name = ["contactInfo", "ceoInfo", "email"];
        if (index !== 0) {
          name = ["contactInfo", "responsibleOfficersInfo", index - 1, "email"];
        }

        return (
          <Form.Item name={name} noStyle rules={commonRules}>
            <Input
              suffix={index === 1 && <Star className="h-4 w-4" />}
              disabled={index === 1}
            />
          </Form.Item>
        );
      },
    },
    {
      className: "p-0",
      render: (_, { key }, index) => (
        <Button
          className="group h-10 w-10 border-none bg-white px-4 py-3"
          disabled={index < 2}
          role="button"
          icon={
            <Trash
              className={cn(
                "h-5 w-5 text-[#11111180]",
                index < 2 && "text-[#1111111A]",
                index < 2 ? "" : "group-hover:text-secondary-blue",
              )}
            />
          }
          onClick={() => deleteRow(key)}
        ></Button>
      ),
    },
  ];

  return (
    <div className="mt-6">
      <Table
        bordered
        dataSource={infos}
        columns={columns}
        pagination={false}
        size="small"
        rowKey={(record) => record.key}
      />
      {infos.length < 4 && (
        <Button
          type="dashed"
          onClick={addRow}
          className="mt-4 w-full"
          icon={<Plus className="h-4 w-4" />}
          iconPosition="start"
        >
          Мөр нэмэх
        </Button>
      )}
    </div>
  );
}
