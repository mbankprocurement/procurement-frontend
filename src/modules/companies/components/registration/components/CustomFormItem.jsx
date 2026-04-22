import { ReadOnlyInput } from "../../../../common/components";

export function CustomFormItem({
  label,
  value,
  suffix,
  getValueProps,
  disabled,
}) {
  if (getValueProps) {
    value = getValueProps(value);
  }

  return (
    <div className="flex w-full flex-col">
      <label className="leading-5.5 mb-2 text-nowrap text-sm text-[#11111199]">
        {label}
      </label>
      <ReadOnlyInput value={value} disabled={disabled} suffix={suffix} />
    </div>
  );
}
