import { Segmented } from "antd";
import {
  BuildingsIcon,
  BuildingsIconFilled,
  UserIcon,
  UserIconFilled,
} from "../../../assets/icons";
import { cn } from "../../../lib/utils";

export default function CustomSegmented({ segmentValue, handleSegmentChange }) {
  return (
    <div className="flex flex-1">
      <Segmented
        className="w-full p-0"
        block
        onChange={(value) => {
          handleSegmentChange(value);
        }}
        options={[
          {
            label: (
              <div className="flex items-center justify-center gap-1">
                {segmentValue === 0 ? (
                  <BuildingsIconFilled className="h-5 w-5 text-white" />
                ) : (
                  <BuildingsIcon className="h-5 w-5" />
                )}
                <span>Байгууллага</span>
              </div>
            ),
            value: 0,
            className: cn(
              "bg-white rounded-tl-lg rounded-bl-lg rounded-br-none rounded-tr-none text-[#111111B2] border border-r-none",
              segmentValue === 0 &&
                "bg-secondary-blue text-white border-secondary-blue",
            ),
          },
          {
            label: (
              <div className="flex items-center justify-center gap-1">
                {segmentValue === 1 ? (
                  <UserIconFilled className="h-5 w-5 text-white" />
                ) : (
                  <UserIcon className="h-5 w-5" />
                )}
                <span>Хувь хүн</span>
              </div>
            ),
            value: 1,
            className: cn(
              "bg-white rounded-tr-lg rounded-br-lg rounded-tl-none rounded-bl-none text-[#111111B2] border border-l-none",
              segmentValue === 1 &&
                "bg-secondary-blue text-white border-secondary-blue",
            ),
          },
        ]}
      />
    </div>
  );
}
