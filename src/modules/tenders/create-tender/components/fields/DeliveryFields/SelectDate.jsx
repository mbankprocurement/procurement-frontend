import dayjs from "dayjs";
import { DatePicker } from "@common/components";

export function SelectDate(props) {
  return (
    <DatePicker
      placeholder="Сонгох"
      className="w-full"
      showNow={false}
      disabledDate={(current) => {
        const yesterday = dayjs().add(-1, "days");
        return yesterday >= current;
      }}
      {...props}
    />
  );
}

export default SelectDate;
