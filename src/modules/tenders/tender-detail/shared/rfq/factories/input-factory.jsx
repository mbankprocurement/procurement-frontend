import { Select } from "antd";
import { FormattedInputNumber } from "../components/FormattedInputNumber";
import { FIELD_TYPE } from "../config/field-definitions";
import { Input } from "antd";

// Factory pattern - maps field type to component
const INPUT_COMPONENTS = {
  [FIELD_TYPE.TEXT]: () => <Input />,
  [FIELD_TYPE.NUMBER]: () => <FormattedInputNumber />,
  [FIELD_TYPE.DISABLED]: () => <Input disabled />,
  [FIELD_TYPE.SELECT]: ({ options }) => <Select options={options} />,
};

export function createInputComponent(fieldDef, optionsMap) {
  console.log(fieldDef);
  const { type, optionsKey } = fieldDef;
  const factory = INPUT_COMPONENTS[type];

  if (!factory) {
    console.warn(`Unknown field type: ${type}`);
    return <Input />;
  }

  const options = optionsKey ? optionsMap[optionsKey] : undefined;
  return factory({ options });
}

export function createValidationRules(fieldDef, optionsMap) {
  const rules = [];

  if (fieldDef.required) {
    rules.push({ required: true, message: "Талбар оруулна уу" });
  }

  if (fieldDef.validator) {
    const options = fieldDef.optionsKey ? optionsMap[fieldDef.optionsKey] : [];
    rules.push({
      validator: (_, value) => {
        const error = fieldDef.validator(value, options);
        return error ? Promise.reject(new Error(error)) : Promise.resolve();
      },
    });
  }

  return rules;
}
