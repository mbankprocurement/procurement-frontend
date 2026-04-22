import { DatePicker as AntDatePicker } from "antd";
import dayjs from "dayjs";
import { withDatePickerConfig } from "./DatePicker";

const DEFAULT_DATE_PRESETS = [
  { label: "Өнгөрсөн 7 хоног", value: [dayjs().subtract(7, "day"), dayjs()] },
  { label: "Өнгөрсөн 14 хоног", value: [dayjs().subtract(14, "day"), dayjs()] },
  { label: "Өнгөрсөн сар", value: [dayjs().subtract(1, "month"), dayjs()] },
  { label: "Өнгөрсөн 3 сар", value: [dayjs().subtract(3, "month"), dayjs()] },
  { label: "Өнгөрсөн 6 сар", value: [dayjs().subtract(6, "month"), dayjs()] },
];

function BaseRangePicker(props) {
  const { presets, ...rest } = props;

  return (
    <AntDatePicker.RangePicker
      presets={DEFAULT_DATE_PRESETS}
      placeholder={["Эхлэх огноо", "Дуусах "]}
      {...rest}
    />
  );
}

const RangePicker = withDatePickerConfig(BaseRangePicker);

export default RangePicker;
