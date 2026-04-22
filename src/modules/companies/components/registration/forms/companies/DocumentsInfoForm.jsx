import { Button } from "antd";
import { Uploader2 } from "@common/components";
import CustomForm from "../../components/Form";
import { InfoCircle, Upload as UploadIcon } from "@/assets/icons";

export default function DocumentsInfoForm({ formData, form }) {
  const fields = [
    {
      label: "Улсын бүртгэлийн гэрчилгээ",
      name: ["basicInfo", "certificateOfRegistration"],
      valuePropName: "fileList",
      rules: [{ required: true }],
      required: true,
      nested: true,
      render: () => (
        <Uploader2 className="flex flex-col-reverse" multiple>
          <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
        </Uploader2>
      ),
      className: "col-span-12",
    },
    {
      label: "Тусгай зөвшөөрөл",
      name: ["basicInfo", "specialPermitInfo"],
      valuePropName: "fileList",
      nested: true,
      render: () => (
        <Uploader2 className="flex flex-col-reverse" multiple>
          <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
        </Uploader2>
      ),
      className: "col-span-12",
    },
    {
      label: "Нэмэлт баримт бичиг",
      name: ["basicInfo", "distributorCertificationInfo"],
      valuePropName: "fileList",
      nested: true,
      render: () => (
        <Uploader2 className="flex flex-col-reverse" multiple>
          <Button icon={<UploadIcon className="h-4 w-4" />}>Upload</Button>
        </Uploader2>
      ),
      className: "col-span-12",
    },
  ];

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
      <CustomForm
        formData={formData}
        form={form}
        fields={fields}
        name="documentsInfoForm"
      />
    </div>
  );
}
