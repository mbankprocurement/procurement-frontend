import { DatePicker } from "antd";
import { Calendar } from "@/assets/icons";

export function withDatePickerConfig(Component) {
  return function DatePickerWithConfig(props) {
    const extendedProps = {
      placeholder: "Сонгох",
      suffixIcon: <Calendar className="text-[#11111173]" />,
      ...props,
    };

    return <Component {...extendedProps} />;
  };
}

export default withDatePickerConfig(DatePicker);
