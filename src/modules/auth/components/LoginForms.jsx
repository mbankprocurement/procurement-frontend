import { Form, Input } from "antd";
import { requiredRules } from "../../companies/components/registration/components/FormRules";

export const PersonForm = () => {
  return (
    <>
      <Form.Item
        label="Имэйл хаяг"
        rules={[
          requiredRules,
          {
            type: "email",
            message: "Имэйл хаяг буруу байна",
          },
        ]}
        name="username"
      >
        <Input placeholder="user@example.com" />
      </Form.Item>
      <Form.Item label="Нууц үг" rules={[requiredRules]} name="password">
        <Input.Password placeholder="********" type="password" />
      </Form.Item>
    </>
  );
};

export const CompanyForm = () => {
  return (
    <>
      <Form.Item
        label="Регистрийн дугаар"
        rules={[
          requiredRules,
          {
            len: 7,
            message: "Регистрийн дугаар болох 7 оронтой тоо оруулна уу",
          },
        ]}
        name="username"
        tooltip="Байгууллага бол 7 оронтой регистрийн дугаар"
      >
        <Input placeholder="0000000" />
      </Form.Item>
      <Form.Item label="Нууц үг" rules={[requiredRules]} name="password">
        <Input.Password placeholder="********" type="password" />
      </Form.Item>
    </>
  );
};
