import { Col, Divider, Row } from "antd";
import { Input } from "antd";
import { Select } from "antd";
import { Form } from "antd";
import { useCallback } from "react";
import { useMemo } from "react";

/**
 * Generic Form Component utilizing Antd Form
 * @param {Object} props
 * @param {Array} props.fields - Array of field configurations
 * @param {Object} props.layout - Form layout configuration
 */
export default function GenericForm2({
  fields = [],
  layout = { type: "vertical", columns: 1 },
  loading,
}) {
  // Render individual field based on type
  const renderField = useCallback(
    (field) => {
      const {
        name,
        label,
        type = "input",
        rules = [],
        placeholder,
        options = [],
        disabled = false,
        hidden = false,
        dependencies = [],
        render,
        fieldProps = {},
        span = null,
        ...fieldConfig
      } = field;

      if (render && typeof render === "function") {
        return render();
      }

      const commonProps = {
        placeholder: placeholder || "-",
        disabled: disabled || loading,
        ...fieldProps,
      };

      let fieldComponent;

      switch (type) {
        case "select":
          fieldComponent = (
            <Select
              {...commonProps}
              options={options}
              mode={fieldConfig.multiple ? "multiple" : undefined}
              allowClear
              showSearch={fieldConfig.searchable !== false}
              optionFilterProp="label"
              //   filterSort={fieldConfig.filterSort? }
            />
          );
          break;
        default:
          fieldComponent = <Input {...commonProps} />;
      }

      const formItemProps = {
        name,
        label,
        rules,
        dependencies,
        hidden,
        valluePropName:
          type === "switch" || type === "checkbox" ? "checked" : "value",
        ...fieldConfig.formItemProps,
      };

      const colSpan = span || 24 / layout.columns;

      return (
        <Col key={name} span={colSpan}>
          <Form.Item {...formItemProps}>{fieldComponent}</Form.Item>
        </Col>
      );
    },
    [layout.columns, loading],
  );

  // Group fields by sections
  const groupedFields = useMemo(() => {
    const groups = {};

    fields.forEach((field) => {
      const section = field.section || "default";
      if (!groups[section]) {
        groups[section] = [];
      }
      groups[section].push(field);
    });

    return groups;
  }, [fields]);

  return (
    <Form layout={layout.type || "vertical"}>
      {Object.entries(groupedFields).map(([sectionName, sectionFields]) => (
        <div key={sectionName}>
          {sectionName !== "default" && (
            <>
              <Divider className="my-0" />
              <h3 className="my-4 text-sm font-semibold text-[]">
                {sectionName}
              </h3>
            </>
          )}
          <Row gutter={16}>{sectionFields.map(renderField)}</Row>
        </div>
      ))}
    </Form>
  );
}

// Render individual field based on type
export const renderField = (field) => {
  const {
    name,
    label,
    type = "input",
    rules = [],
    options,
    span = null,
    ...fieldConfig
  } = field;

  console.log(fieldConfig);

  let fieldComponent;

  switch (type) {
    case "select": {
      // const defaultSort = (optionA, optionB) => ()
      fieldComponent = (
        <Select
          options={options}
          mode={fieldConfig.multiple ? "multiple" : undefined}
          allowClear
          showSearch={fieldConfig.searchable !== false}
          optionFilterProp="label"
          value={fieldConfig.value}
          {...fieldConfig}
          //   filterSort={fieldConfig.filterSort ? :null}
        />
      );
      break;
    }
    default:
      fieldComponent = <Input />;
  }

  const formItemProps = {
    name,
    label,
    rules,
    valuePropName: fieldConfig.formItemProps?.valuePropName
      ? fieldConfig.formItemProps.valuePropName
      : type === "switch" || type === "checkbox"
        ? "checked"
        : "value",
  };

  const colSpan = span || 12;

  return (
    <Col key={name} span={colSpan}>
      <Form.Item {...formItemProps}>{fieldComponent}</Form.Item>
    </Col>
  );
};

// Helper function to create field configurations
export const createField = (config) => ({
  type: "input",
  rules: [],
  ...config,
});

// Validation patterns
export const ValidationPatterns = {
  cyrillic: /^[а-яёүөА-ЯЁҮӨ\s\-']+$/,
  english: /^[a-zA-Z\s\-']+$/,
  cyrillicMongolian: /^[а-яёүөА-ЯЁҮӨ\s\-']+$/,
  phone: /^[\d\-+().\s]+$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  cyrillicAlphanumeric: /^[а-яёүөА-ЯЁҮӨ0-9\s\-']+$/,
};

// Validation rule creators
export const ValidationRules = {
  cyrillic: (
    message = "Зөвхөн кирилл үсэг, зай, зураас оруулах боломжтой",
  ) => ({
    pattern: ValidationPatterns.cyrillic,
    message,
  }),

  english: (
    message = "Only English letters, spaces, and hyphens are allowed",
  ) => ({
    pattern: ValidationPatterns.english,
    message,
  }),

  cyrillicMongolian: (
    message = "Зөвхөн монгол кирилл үсэг, зай, зураас оруулах боломжтой",
  ) => ({
    pattern: ValidationPatterns.cyrillicMongolian,
    message,
  }),

  phone: (message = "Зөв утасны дугаар оруулна уу") => ({
    pattern: ValidationPatterns.phone,
    message,
  }),

  required: (message) => ({
    required: true,
    message,
  }),

  email: (message = "Зөв имэйл хаяг оруулна уу") => ({
    type: "email",
    message,
  }),

  minLength: (min, message) => ({
    min,
    message: message || `Хамгийн багадаа ${min} тэмдэгт байх ёстой`,
  }),

  maxLength: (max, message) => ({
    max,
    message: message || `Хамгийн ихдээ ${max} тэмдэгт байх ёстой`,
  }),
};

// Common field templates
export const FieldTemplates = {
  text: (name, label, required = false) =>
    createField({
      name,
      label,
      type: "input",
      rules: required ? [ValidationRules.required()] : [],
    }),

  select: ({
    name,
    label,
    options,
    required = false,
    multiple = false,
    ...res
  }) =>
    createField({
      name,
      label,
      type: "select",
      options,
      rules: required ? [ValidationRules.required()] : [],
      multiple,
      ...res,
    }),
};
