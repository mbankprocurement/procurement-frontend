import { RangePicker } from "@common/components/date-picker";
import { useDateFilter } from "./use-date-filter";

export default function DateFilter() {
  const { dateRange, updateDateRange } = useDateFilter();

  return (
    <RangePicker
      value={dateRange}
      onChange={updateDateRange}
      allowClear={true}
    />
  );
}
