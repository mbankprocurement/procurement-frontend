import { Button } from "antd";

import { Times, TimesCircleIcon } from "@/assets/icons";

/**
 * SelectionBar Component
 * Bottom action bar for bulk operations on selected rows
 *
 * @param {Object} props
 * @param {number} props.count - Number of selected items
 * @param {Function} props.onForfeit - Callback for forfeit action
 * @param {Function} props.onClear - Callback to clear selection
 */
export default function SelectionBar({ count, onForfeit, onClear }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-4 rounded-xl bg-white p-2 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-[#015EEA] px-2 py-0.5 font-medium text-white">
            {count}
          </span>
          <span className="text-xs text-[#717680]">Сонгогдсон</span>
        </div>

        <Button
          icon={<TimesCircleIcon className="h-5 w-5 text-[#F5222D]" />}
          className="font-medium text-[#181D27] hover:text-[#CF1322]"
          onClick={onForfeit}
        >
          Шалгараагүй
        </Button>

        <Button
          type="text"
          icon={<Times className="flex h-4 w-4 items-center text-[#000000]" />}
          onClick={onClear}
        />
      </div>
    </div>
  );
}
