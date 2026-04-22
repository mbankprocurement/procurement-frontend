import { Radio } from "antd";

const RadioButtonGroup = ({ options, defaultValue, onChange }) => {
  return (
    <Radio.Group
      optionType="button"
      buttonStyle="solid"
      value={defaultValue}
      onChange={onChange}
    >
      {options.map((option) => (
        <Radio key={option.value} value={option.value}>
          {option.label}
        </Radio>
      ))}
    </Radio.Group>
  );
};

export default RadioButtonGroup;
