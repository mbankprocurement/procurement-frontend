import { useEffect } from "react";
import { Form, Input, Button } from "antd";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import Editor from "ckeditor5-custom-build/build/ckeditor";

export default function Template({ template, ...props }) {
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue(template);
  }, [template, form]);

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={(values) => props.onSubmit(values)}
    >
      <Form.Item label="Гарчиг" name="subject">
        <Input />
      </Form.Item>

      <Form.Item
        name="content"
        valuePropName="data"
        getValueFromEvent={(event, editor) => {
          const data = editor.getData();
          return data;
        }}
        rules={[{ required: true, message: "Урилга хоосон байж болохгүй..." }]}
      >
        <CKEditor editor={Editor} />
      </Form.Item>

      <Button htmlType="submit" type="primary">
        Хадгалах
      </Button>
    </Form>
  );
}
