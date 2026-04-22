import { useCallback } from "react";
import { Form, Input, Select } from "antd";
import { useResponsibleOfficers } from "../hooks";

/**
 * Component for selecting responsible officer
 */
export default function ResponsibleOfficerSelector({ form }) {
  const { options, loading } = useResponsibleOfficers();

  const handleSelect = useCallback(
    (_, option) => {
      if (option?.data) {
        const { surname, name } = option.data;
        const fullname = `${surname?.[0]}. ${name}`;
        form.setFieldsValue({
          responsibleOfficersInfo: {
            ...option.data,
            name: fullname,
          },
        });
      }
    },
    [form],
  );

  return (
    <div className="mt-6 flex w-full gap-4">
      <Form.Item
        label="Нэр"
        rules={[{ required: true, message: "Ажилтан сонгох" }]}
        name={["responsibleOfficersInfo", "name"]}
        className="w-full"
      >
        <Select options={options} loading={loading} onChange={handleSelect} />
      </Form.Item>

      <Form.Item
        name={["responsibleOfficersInfo", "role"]}
        label="Албан тушаал"
        className="w-full"
      >
        <Input disabled />
      </Form.Item>

      <Form.Item
        name={["responsibleOfficersInfo", "email"]}
        label="Имэйл"
        className="w-full"
      >
        <Input disabled />
      </Form.Item>

      <Form.Item
        name={["responsibleOfficersInfo", "phoneNumber"]}
        label="Утас"
        className="w-full"
      >
        <Input disabled />
      </Form.Item>
    </div>
  );
}
