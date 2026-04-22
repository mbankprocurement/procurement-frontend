import { memo } from "react";
import { Form, Input, Checkbox } from "antd";
import Editor from "ckeditor5-custom-build";
import { CKEditor } from "@ckeditor/ckeditor5-react";

import { REQUIREMENT_ITEMS } from "@/modules/tenders/constants";
import { InfoBox } from "@common/components";

export const GeneralInfoFields = memo(() => {
  return (
    <div>
      <InfoBox
        message=" Та бараа, үйлчилгээний тодорхойлолт, тоо хэмжээ, нийлүүлэх хугацаа гэх
        мэт мэдээллийг бичнэ үү, мөн хүснэгт оруулах бол word-с хуулна уу."
      />
      <Form.Item
        name="common"
        valuePropName="data"
        getValueFromEvent={(_, editor) => editor.getData()}
        rules={[
          {
            required: true,
            message: () => (
              <span className="mt-1">Дэлгэрэнгүй мэдээлэл оруулна уу!</span>
            ),
          },
        ]}
        className="mt-4"
      >
        <CKEditor editor={Editor} />
      </Form.Item>
    </div>
  );
});

GeneralInfoFields.displayName = "GeneralInfoFields";

const RequirementRow = ({ children }) => (
  <div className={`flex items-center gap-3 px-3 py-2`}>{children}</div>
);

const InputNumber = ({ value, onChange, placeholder, ...props }) => {
  const formatNumber = (num) => {
    if (!num) return "";
    const numStr = num.toString().replace(/\D/g, "");
    return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleChange = (e) => {
    const inputValue = e.target.value;
    const rawValue = inputValue.replace(/,/g, "");

    if (rawValue === "" || /^\d+$/.test(rawValue)) {
      onChange?.(rawValue);
    }
  };

  return (
    <Input
      {...props}
      value={formatNumber(value)}
      onChange={handleChange}
      placeholder={placeholder}
    />
  );
};

export const SupplierRequirements = memo(() => {
  const renderDynamicLabel = (item) => {
    if (!item.hasInput || !item.inputConfig) return item.label;

    const { token, name, type, placeholder } = item.inputConfig;
    const parts = item.label.split(new RegExp(`(${token})`, "g"));

    return (
      <span className="inline-flex flex-wrap items-center gap-1">
        {parts.map((part, index) => {
          if (part === token) {
            return (
              <Form.Item
                key={index}
                name={name}
                noStyle
                dependencies={[["requirements", item.key]]}
                rules={[
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const isChecked = getFieldValue([
                        "requirements",
                        item.key,
                      ]);
                      if (isChecked && (value === undefined || value === "")) {
                        return Promise.reject(new Error("Required"));
                      }
                      return Promise.resolve();
                    },
                  }),
                ]}
              >
                {type === "number" ? (
                  <InputNumber
                    maxLength={2}
                    className="h-8 w-12"
                    controls={false}
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <Input
                    placeholder={placeholder}
                    className="mx-1 h-8 w-[800px]"
                    size="small"
                    onClick={(e) => e.stopPropagation()}
                  />
                )}
              </Form.Item>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col rounded-lg border border-[#E9EAEB]">
        {REQUIREMENT_ITEMS.map((item) => (
          <RequirementRow key={item.key} isLast={item.isLast}>
            <Form.Item
              name={["requirements", item.key]}
              valuePropName="checked"
              noStyle
            >
              <Checkbox className="whitespace-normal">
                {renderDynamicLabel(item)}
              </Checkbox>
            </Form.Item>
          </RequirementRow>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <p className="m-0">Нийлүүлэгчид тавих нэмэлт шаардлага</p>
        <Form.Item
          name="requirement"
          valuePropName="data"
          getValueFromEvent={(_, editor) => editor.getData()}
        >
          <CKEditor editor={Editor} />
        </Form.Item>
      </div>
    </div>
  );
});

SupplierRequirements.displayName = "SupplierRequirements";
