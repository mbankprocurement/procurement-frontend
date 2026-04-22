import { DatePicker as AntDatePicker, ConfigProvider } from "antd";
import dayjs from "dayjs";
import locale from "antd/locale/mn_MN";
import "dayjs/locale/mn";
dayjs.locale("mn");

import { Calendar } from "../../../assets/icons";

export default function DatePicker(props) {
  const extendedProps = {
    placeholder: "Сонгох",
    suffixIcon: <Calendar className="text-[#11111173]" />,
    ...props,
  };

  return (
    <ConfigProvider locale={locale}>
      <AntDatePicker {...extendedProps} />
    </ConfigProvider>
  );
}
