import {
  Form,
  Input,
  Select,
  DatePicker,
  TimePicker,
  InputNumber,
  Switch,
  Radio,
  Checkbox,
  Upload,
  Button,
  Row,
  Col,
  Divider,
  Spin,
  App,
} from "antd";
import {
  UploadOutlined,
  PlusOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import { useState, useEffect, useCallback, useMemo } from "react";

const { TextArea } = Input;
const { RangePicker } = DatePicker;
const { Group: RadioGroup } = Radio;
const { Group: CheckboxGroup } = Checkbox;

// Constant upload action URL
const { VITE_API_URL } = import.meta.env;
const UPLOAD_ACTION_URL = `${VITE_API_URL}/uploadto`;

/**
 * Generic Form Component utilizint Antd Form
 * @param {Object} props
 * @param {Array} props.fields - Array of field configurations
 * @param {Object} props.formProps - Ant Design Form props
 * @param {Function} props.onSubmit - Submit handler
 * @param {Function} props.onValuesChange - Values change handler
 * @param {Object} props.initialValues - Initial form values
 * @param {boolean} props.loading - Loading state
 * @param {Object} props.layout - Form layout configuration
 * @param {Array} props.actions - Custom action buttons
 * @param {Boolean} props.showActions - Whether to show actions
 * @param {Function} props.validator - Custom form validator
 */
export default function GenericForm({
  fields = [],
  formProps = {},
  onSubmit,
  onValuesChange,
  initialValues = {},
  loading = false,
  layout = { type: "vertical", columns: 1 },
  actions = null,
  showActions = true,
  validator,
  className = "",
  form,
  ...restProps
}) {
  const [fieldStates, setFieldStates] = useState({});
  const [uploadStates, setUploadStates] = useState({});
  const { message } = App.useApp();

  // Initialize form with initial values
  useEffect(() => {
    if (Object.keys(initialValues).length > 0) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, form]);

  // Handle form submission
  const handleSubmit = useCallback(
    async (values) => {
      try {
        if (validator) {
          const validationResult = await validator(values);
          if (!validationResult.isValid) {
            message.error(validationResult.message || "Validation failed");
            return;
          }
        }

        if (onSubmit) {
          await onSubmit(values);
        }
      } catch (error) {
        message.error("Form submission failed");
        console.error("Form submission error:", error);
      }
    },
    [onSubmit, validator, message],
  );

  // Handle values change
  const handleValuesChange = useCallback(
    (changedValues, allValues) => {
      if (onValuesChange) {
        onValuesChange(changedValues, allValues);
      }
    },
    [onValuesChange],
  );

  // Dynamic field visibility and state management
  const updateFieldState = useCallback((fieldName, state) => {
    setFieldStates((prev) => ({
      ...prev,
      [fieldName]: { ...prev[fieldName], ...state },
    }));
  }, []);

  // File upload handlers
  const createUploadHandlers = useCallback((fieldName, uploadConfig = {}) => {
    const beforeUpload = (file) => {
      const {
        maxSize = 10,
        allowedTypes = ["image/jpeg", "image/png", "image/jpg"],
      } = uploadConfig;

      if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
        message.error(`Only ${allowedTypes.join(", ")} files are allowed!`);
        return false;
      }

      const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
      if (!isLtMaxSize) {
        message.error(`File must be smaller than ${maxSize}MB!`);
        return false;
      }

      return true;
    };

    const onChange = (info) => {
      setUploadStates((prev) => ({
        ...prev,
        [fieldName]: {
          ...prev[fieldName],
          loading: info.file.status === "uploading",
          fileList: info.fileList,

          // Add imageUrl when upload is successful
          imageUrl:
            info.file.status === "done" && info.file.response
              ? `${VITE_API_URL}/uploaded-file-read?key=${info.file.response}`
              : prev[fieldName]?.imageUrl, // Keep existing imageUrl if upload fails
        },
      }));

      if (info.file.status === "done") {
        message.success(`${info.file.name} uploaded successfully`);
      } else if (info.file.status === "error") {
        message.error(`${info.file.name} upload failed`);
      }
    };

    return { beforeUpload, onChange };
  }, []);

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

      if (hidden) return null;

      // Custom render function takes precedence
      if (render && typeof render === "function") {
        return render(form, fieldStates[name] || {}, updateFieldState);
      }

      const commonProps = {
        placeholder: placeholder || "-",
        disabled: disabled || loading,
        ...fieldProps,
      };

      let fieldComponent;

      switch (type) {
        case "input":
          fieldComponent = <Input {...commonProps} />;
          break;

        case "textarea":
          fieldComponent = <TextArea rows={4} {...commonProps} />;
          break;

        case "password":
          fieldComponent = <Input.Password {...commonProps} />;
          break;

        case "number":
          fieldComponent = (
            <InputNumber style={{ width: "100%" }} {...commonProps} />
          );
          break;

        case "select": {
          const defaultSort = (optionA, optionB) =>
            (optionA?.label ?? "")
              .toLowerCase()
              .localeCompare((optionB?.label ?? "").toLowerCase());

          fieldComponent = (
            <Select
              {...commonProps}
              options={options}
              mode={fieldConfig.multiple ? "multiple" : undefined}
              allowClear
              showSearch={fieldConfig.searchable !== false}
              optionFilterProp="label"
              filterSort={fieldConfig.filterSort ? defaultSort : null}
            />
          );
          break;
        }

        case "radio":
          fieldComponent = <RadioGroup options={options} {...commonProps} />;
          break;

        case "checkbox":
          if (fieldConfig.group) {
            fieldComponent = (
              <CheckboxGroup options={options} {...commonProps} />
            );
          } else {
            fieldComponent = (
              <Checkbox {...commonProps}>
                {fieldConfig.checkboxLabel || label}
              </Checkbox>
            );
          }
          break;

        case "switch":
          fieldComponent = (
            <Switch
              {...commonProps}
              checkedChildren={fieldConfig.checkedText || "On"}
              unCheckedChildren={fieldConfig.uncheckedText || "Off"}
            />
          );
          break;

        case "date":
          fieldComponent = (
            <DatePicker style={{ width: "100%" }} {...commonProps} />
          );
          break;

        case "time":
          fieldComponent = (
            <TimePicker style={{ width: "100%" }} {...commonProps} />
          );
          break;

        case "dateRange":
          fieldComponent = (
            <RangePicker style={{ width: "100%" }} {...commonProps} />
          );
          break;

        case "upload": {
          const uploadHandlers = createUploadHandlers(
            name,
            fieldConfig.uploadConfig,
          );
          const uploadState = uploadStates[name] || {};

          // Base upload props with constant action URL
          const baseUploadProps = {
            action: UPLOAD_ACTION_URL,
            name: fieldConfig.uploadConfig?.fileFieldName || "file",
            withCredentials: true,
            ...commonProps,
          };

          if (fieldConfig.uploadConfig?.uploadType === "dragger") {
            const { Dragger } = Upload;
            fieldComponent = (
              <Dragger
                {...uploadHandlers}
                {...baseUploadProps}
                multiple={fieldConfig.multiple}
                listType={fieldConfig.listType || "text"}
                {...commonProps}
              >
                <p className="ant-upload-drag-icon">
                  <UploadOutlined />
                </p>
                <p className="ant-upload-text">
                  Click or drag file to this area to upload
                </p>
              </Dragger>
            );
          } else if (fieldConfig.uploadConfig?.uploadType === "avatar") {
            let imageUrl = uploadState.imageUrl || initialValues[name];

            if (Array.isArray(imageUrl)) {
              imageUrl = `${VITE_API_URL}/uploaded-file-read?key=${imageUrl[0].url}`;
            }

            fieldComponent = (
              <Upload
                {...uploadHandlers}
                {...baseUploadProps}
                listType="picture-card"
                showUploadList={false}
                multiple={false}
                maxCount={1}
                {...commonProps}
              >
                {imageUrl && !uploadState.loading ? (
                  <img
                    src={imageUrl}
                    alt="avatar"
                    style={{ width: 100, height: 100 }}
                  />
                ) : (
                  <div>
                    {uploadState.loading ? (
                      <LoadingOutlined />
                    ) : (
                      <PlusOutlined />
                    )}
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                )}
              </Upload>
            );
          } else {
            fieldComponent = (
              <Upload
                {...uploadHandlers}
                {...baseUploadProps}
                multiple={fieldConfig.uploadConfig?.multiple}
                listType={fieldConfig.uploadConfig?.listType || "text"}
                {...commonProps}
              >
                <Button icon={<UploadOutlined />}>Upload</Button>
              </Upload>
            );
          }

          break;
        }

        default:
          fieldComponent = <Input {...commonProps} />;
      }

      const formItemProps = {
        name,
        label,
        rules,
        dependencies,
        hidden,
        valuePropName:
          type === "switch" || type === "checkbox" ? "checked" : "value",
        ...fieldConfig.formItemProps,
      };

      // Handle special cases for upload components
      if (type === "upload") {
        const uploadType = fieldConfig.uploadConfig.uploadType;
        if (uploadType === "avatar") {
          formItemProps.valuePropName = "fileList";
          formItemProps.getValueFromEvent = (e) => {
            if (Array.isArray(e)) return e;
            return e && e.fileList;
          };
        }
      }

      const colSpan = span || 24 / layout.columns;

      return (
        <Col key={name} span={colSpan}>
          <Form.Item {...formItemProps}>{fieldComponent}</Form.Item>
        </Col>
      );
    },
    [
      loading,
      layout.columns,
      form,
      fieldStates,
      updateFieldState,
      createUploadHandlers,
      uploadStates,
      initialValues,
    ],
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

  // Default actions
  const defaultActions = [
    <Button key="reset" onClick={() => form.resetFields()}>
      Reset
    </Button>,
    <Button key="submit" type="primary" htmlType="submit" loading={loading}>
      Submit
    </Button>,
  ];

  const renderActions = () => {
    const actionsToRender = actions || defaultActions;
    return (
      <Row justify="end" gutter={8}>
        {actionsToRender.map((action, index) => (
          <Col key={index}>{action}</Col>
        ))}
      </Row>
    );
  };

  return (
    <Spin spinning={loading}>
      <Form
        form={form}
        layout={layout.type || "vertical"}
        onFinish={handleSubmit}
        onValuesChange={handleValuesChange}
        initialValues={initialValues}
        className={className}
        validateTrigger="onSubmit"
        {...formProps}
        {...restProps}
      >
        {Object.entries(groupedFields).map(([sectionName, sectionFields]) => (
          <div key={sectionName}>
            {sectionName !== "default" && (
              <>
                <Divider className="my-0" />
                <h3 className="my-4 text-sm font-semibold text-[#111111E5]">
                  {sectionName}
                </h3>
              </>
            )}
            <Row gutter={16}>{sectionFields.map(renderField)}</Row>
          </div>
        ))}

        {showActions && (
          <>
            <Divider />
            {renderActions()}
          </>
        )}
      </Form>
    </Spin>
  );
}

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
      rules: required
        ? [ValidationRules.required(`${label} оруулах шаардлагатай`)]
        : [],
    }),

  // Cyrillic text field (for Mongolian names)
  textCyrillic: (name, label, required = false) =>
    createField({
      name,
      label,
      type: "input",
      rules: [
        ...(required
          ? [ValidationRules.required(`${label} оруулах шаардлагатай`)]
          : []),
        ValidationRules.cyrillic(),
      ],
    }),

  // English text field
  textEnglish: (name, label, required = false) =>
    createField({
      name,
      label,
      type: "input",
      rules: [
        ...(required ? [ValidationRules.required(`${label} is required`)] : []),
        ValidationRules.english(),
      ],
    }),

  email: (name = "email", label = "Email", required = true) =>
    createField({
      name,
      label,
      type: "input",
      rules: [
        ...(required
          ? [{ required: true, message: `${label} is required` }]
          : []),
        { type: "email", message: "Please enter a valid email" },
      ],
    }),

  phone: (name = "phone", label = "Phone", required = false) =>
    createField({
      name,
      label,
      type: "input",
      rules: [
        ...(required
          ? [{ required: true, message: `${label} is required` }]
          : []),
        {
          pattern: /^\d{8}$/,
          message: "Phone number must be exactly 8 digits",
        },
      ],
    }),

  select: (name, label, options, required = false, multiple = false) =>
    createField({
      name,
      label,
      type: "select",
      options,
      multiple,
      rules: required
        ? [{ required: true, message: `${label} is required` }]
        : [],
    }),

  dateRange: (name, label, required = false) =>
    createField({
      name,
      label,
      type: "dateRange",
      rules: required
        ? [{ required: true, message: `${label} is required` }]
        : [],
    }),

  upload: (name, label, uploadConfig = {}) =>
    createField({
      name,
      label,
      type: "upload",
      uploadConfig: {
        maxSize: 10,
        allowedTypes: ["image/jpeg", "image/png", "image/jpg", "webp"],
        ...uploadConfig,
      },
    }),

  section: (title) => ({ section: title }),
};
