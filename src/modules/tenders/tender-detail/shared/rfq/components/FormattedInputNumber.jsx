import { InputNumber } from "antd";

export const FormattedInputNumber = ({ placeholder, ...props }) => {
  const formatter = (value) => {
    const [start, end] = `${value}`.split(".") || [];
    const v = `${start}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${end ? `${v}.${end}` : `${v}`}`;
  };

  return (
    <InputNumber
      placeholder={placeholder}
      parser={(value) => value?.replace(/\$\s?|(,*)/g, "")}
      formatter={formatter}
      {...props}
    />
  );
};
