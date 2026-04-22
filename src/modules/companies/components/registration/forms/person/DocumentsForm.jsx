import { Button, Form, Divider } from "antd";
import { Upload as UploadIcon } from "../../../../../../assets/icons";
import { Uploader2 } from "../../../../../common/components";

export default function DocumentsForm({ formData, form }) {
  return (
    <Form
      initialValues={formData}
      layout="vertical"
      form={form}
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      name="documentsForm"
    >
      <Form.Item label="Иргэний үнэмлэх нүүр тал" required>
        <Form.Item
          noStyle
          name={["basicInfo", "identityCardFace"]}
          valuePropName="fileList"
          rules={[
            {
              required: true,
              message: "Иргэний үнэмлэх нүүр тал оруулна уу!",
            },
          ]}
        >
          <Uploader2 className="flex flex-col-reverse">
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>
      <Divider className="mb-4 mt-0 bg-[#E8E8E8]" />

      <Form.Item label="Иргэний үнэмлэх ар тал" required>
        <Form.Item
          noStyle
          name={["basicInfo", "identityCardBack"]}
          valuePropName="fileList"
          rules={[
            {
              required: true,
              message: "Иргэний үнэмлэх ар тал оруулна уу!",
            },
          ]}
        >
          <Uploader2 className="flex flex-col-reverse">
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>

      <Divider className="mb-4 mt-0 bg-[#E8E8E8]" />

      <Form.Item label="Үйл ажиллагааны танилцуулга">
        <Form.Item
          noStyle
          name={["activityInfo", "description"]}
          valuePropName="fileList"
        >
          <Uploader2 className="flex flex-col-reverse">
            <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
          </Uploader2>
        </Form.Item>
      </Form.Item>
    </Form>
  );
}
