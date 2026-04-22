import { Input } from "antd";

/**
 * InputNumber Component
 * Formats numeric input with thousand separators (e.g., 1,000,000)
 * Only accepts numeric values
 */
export default function InputNumber({
  value,
  onChange,
  placeholder,
  ...props
}) {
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
}
