import { Input } from "antd";

/**
 * Custom InputNumber component with formatting (comma separators)
 */
export const InputNumber = ({ value, onChange, placeholder, ...props }) => {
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
