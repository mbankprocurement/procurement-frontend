import { Form, Input } from "antd";

export const UnitForm = () => {
  return (
    <>
      <Form.Item label="Хэмжих нэгж" name="name" rules={[{ required: true }]}>
        <Input placeholder="-" />
      </Form.Item>
      <Form.Item label="Товчлол" name="symbol" rules={[{ required: true }]}>
        <Input placeholder="-" />
      </Form.Item>
    </>
  );
};
