import {
  Form,
  Input,
  Select,
  Switch,
  DatePicker,
  InputNumber,
  Cascader,
  Button,
} from "antd";
import { cn } from "@/lib/utils";
import { useMemo } from "react";
import { Plus, Trash } from "@/assets/icons";

export default function CustomForm({
  formData,
  form,
  fields,
  layout = "vertical",
  name,
}) {
  const renderFormItem = (field, index) => {
    if (field.type === "divider") {
      return (
        <div
          key={index}
          className={cn("border-t border-gray-300", field.className)}
        />
      );
    }

    if (field.type === "title") {
      return (
        <div
          key={index}
          className={cn(
            "text-[#111111E5], text-sm font-semibold leading-[22px]",
            field.className,
          )}
        >
          {field.label}
        </div>
      );
    }

    if (field.type === "list") {
      return <CustomList key={index} field={field} />;
    }

    // Handle nested Form.Items
    if (field.nested) {
      return (
        <Form.Item
          key={index}
          label={field.label}
          required={field.required}
          className={cn("m-0", field.className)}
        >
          <Form.Item
            noStyle
            name={field.name}
            rules={field.rules}
            valuePropName={field.valuePropName}
            getValueProps={field.getValueProps}
          >
            {field.render ? (
              field.render({ field, formData, form, index })
            ) : (
              <FormField {...field} />
            )}
          </Form.Item>
        </Form.Item>
      );
    }

    if (field.render) {
      return field.render({ field, formData, form, index });
    }

    // Regular form items
    return (
      <Form.Item
        key={index}
        label={field.label}
        name={field.name}
        rules={field.rules}
        dependencies={field.dependencies}
        valuePropName={field.valuePropName}
        getValueProps={field.getValueProps}
        hidden={field.hidden}
        className={cn("m-0", field.className)}
      >
        <FormField {...field} />
      </Form.Item>
    );
  };

  return (
    <Form
      form={form}
      layout={layout}
      initialValues={formData}
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      name={name}
      scrollToFirstError={{
        block: "center",
      }}
    >
      <div className="grid grid-cols-12 gap-4">
        {fields.map((field, index) => renderFormItem(field, index))}
      </div>
    </Form>
  );
}

const FormField = (props) => {
  const { type, ...fieldProps } = props;
  const components = useMemo(
    () => ({
      input: Input,
      select: Select,
      number: CustomNumberInput,
      switch: Switch,
      date: DatePicker,
      cascader: CustomCascader,
    }),
    [],
  );

  const Component = components[type] || Input;
  return <Component {...fieldProps} />;
};

const CustomNumberInput = (props) => {
  return (
    <InputNumber
      {...props}
      onKeyDown={(event) => {
        if (
          !/[0-9]/.test(event.key) &&
          !["Backspace", "ArrowRight", "ArrowLeft", "Tab"].includes(event.key)
        ) {
          event.preventDefault();
        }
      }}
      onPaste={(event) => {
        const pastedText = event.clipboardData.getData("text");
        if (!/^\d+$/.test(pastedText)) {
          event.preventDefault();
        }
      }}
      onDrop={(event) => {
        event.preventDefault();
      }}
      onChange={(value) => {
        const cleanedValue = value?.toString().replace(/[^\d]/g, ""); // Remove non-numeric characters
        props.onChange?.(cleanedValue ? Number(cleanedValue) : undefined);
      }}
      parser={(value) => value?.replace(/[^\d]/g, "")}
      formatter={(value) =>
        value ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ""
      }
    />
  );
};

const CustomList = ({ field: fieldProps }) => {
  const { name, className, children, rules } = fieldProps;

  function Remove({ remove, index }) {
    if (index === 0) {
      return null;
    }

    return (
      <div
        className="h-8 w-8 rounded-md bg-[#F5F5F5] p-1.5 transition-colors duration-300
      ease-linear hover:cursor-pointer hover:bg-[#E5E5E5] hover:shadow-sm"
        role="button"
        onClick={() => remove()}
      >
        <Trash className="h-5 w-5" />
      </div>
    );
  }

  const renderListFields = (listFields, operations) => {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        {listFields.map((field, index) => {
          return renderListField({
            children,
            index,
            ...field,
            ...operations,
          });
        })}
        {listFields.length < fieldProps.max &&
          renderAdd(operations.add, fieldProps)}
      </div>
    );
  };

  const renderListField = (field) => {
    const { name, key, children, index, remove } = field;
    return (
      <div key={key} className="flex items-center gap-x-4">
        {children.map((childField, childIndex) => (
          <Form.Item
            key={childIndex}
            label={childField.label}
            name={[name, childField.name]}
            rules={childField.rules}
            className={cn("m-0", childField.className)}
          >
            <FormField {...childField} />
          </Form.Item>
        ))}
        {renderRemove(key, index, remove, name)}
      </div>
    );
  };

  const renderRemove = (key, index, remove, name) => {
    if (index === 0) {
      return null;
    }
    return (
      <div className="max-w-fit">
        <Form.Item key={`remove-${key}`} label=" " className="m-0">
          <span className="bg-[#F5F5F5]">
            <Remove remove={() => remove(name)} />
          </span>
        </Form.Item>
      </div>
    );
  };

  const renderAdd = (add, field) => {
    return (
      <Button
        className="w-full"
        icon={<Plus className="h-4 w-4" />}
        type="dashed"
        onClick={() => add({})}
      >
        {field.addButtonText || "Нэмэх"}
      </Button>
    );
  };

  return (
    <Form.List name={name} rules={rules}>
      {(listFields, operations) => renderListFields(listFields, operations)}
    </Form.List>
  );
};

const CustomCascader = (props) => {
  return (
    <Cascader
      multiple
      maxTagCount="responsive"
      showCheckedStrategy={Cascader.SHOW_CHILD}
      {...props}
    />
  );
};
