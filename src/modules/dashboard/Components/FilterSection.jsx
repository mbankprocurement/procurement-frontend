import { DatePicker, Select } from "antd";
import dayjs from "dayjs";
import locale from "antd/es/date-picker/locale/mn_MN";
import "dayjs/locale/mn";
import { SECTOR_OPTIONS } from "@/modules/dashboard/Components/constants";

const { RangePicker } = DatePicker;

export function FilterSection({
  branchCompaniesMap,
  selectedCompanyId,
  sectorType,
  isSuperadmin,
  handleDate,
  handleSelect,
  handleSectorChange,
}) {
  const currentYear = dayjs().year();
  const calendarStartDate = `${currentYear}-01-01`;
  const defaultDate = [dayjs(calendarStartDate), dayjs(`${currentYear}-12-31`)];

  return (
    <div className="flex gap-3">
      <RangePicker
        defaultValue={defaultDate}
        locale={locale}
        cellRender={(current, info) => {
          if (info.type !== "date") return info.originNode;
          const style = {};
          if (current.date() === 1) {
            style.border = "1px solid #015eea";
            style.borderRadius = "50%";
          }
          if (current < calendarStartDate) return null;
          return (
            <div className="ant-picker-cell-inner" style={style}>
              {current.date()}
            </div>
          );
        }}
        disabledDate={(current) => current < calendarStartDate}
        showNow={true}
        onChange={handleDate}
        presets={{}}
      />
      {branchCompaniesMap?.length > 0 && (
        <Select
          showSearch
          filterOption={(input, option) =>
            (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
          }
          onChange={handleSelect}
          defaultValue={isSuperadmin ? [] : branchCompaniesMap[0]?.value}
          value={selectedCompanyId}
          style={{ minWidth: "200px" }}
          placeholder="Компани сонгох"
          options={branchCompaniesMap}
          mode="multiple"
          disabled={sectorType !== "all"}
        />
      )}
      {isSuperadmin && (
        <Select
          defaultValue="all"
          placeholder="Сектор сонгох"
          className="max-w-[200px]"
          options={SECTOR_OPTIONS}
          onChange={handleSectorChange}
          disabled={selectedCompanyId?.length > 0}
          value={sectorType}
        />
      )}
    </div>
  );
}
