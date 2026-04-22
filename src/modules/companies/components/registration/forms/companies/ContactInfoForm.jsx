import { Button, Input, Table, Form } from "antd";
import { useState } from "react";
import { Plus, Star, Trash } from "../../../../../../assets/icons";
import { v4 as uuidv4 } from "uuid";
import { InputNumber } from "antd";
import { cn } from "../../../../../../lib/utils";

export default function ContactInfoForm({ formData, form }) {
  const resposiblersWithKeys =
    formData.contactInfo.responsibleOfficersInfo.map((info) => ({
      ...info,
      key: uuidv4(),
    })) || [];

  resposiblersWithKeys.unshift({
    ...(formData.contactInfo?.ceoInfo || {}),
    key: uuidv4(),
  });

  const [infos, setInfos] = useState(resposiblersWithKeys);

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
    <div className="min-w-[920px]">
      <Form
        layout="vertical"
        initialValues={formData}
        form={form}
        name="contactInfoForm"
      >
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
      </Form>
    </div>
  );
}
