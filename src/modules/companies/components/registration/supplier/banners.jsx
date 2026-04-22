import {
  Calendar,
  CheckCircle,
  Envelope,
  InfoCirlce,
  Phone,
} from "../../../../../assets/icons";
import { cn } from "../../../../../lib/utils";
import { formattedDateTime } from "../../../../common/utils";

export default function SupplierBanner({ data }) {
  const style = {
    pending: {
      border: "b-[#FDCE9B]",
      background_secondary: "bg-[#FEE3C7]",
      background: "bg-[#FFF4E8]",
      color: "text-[#8F500D]",
      color_secondary: "text-[#8C131A]",
      color_divider: "text-[#FDCACD]",
    },
    changed: {
      border: "b-[##92BAF6]",
      background_secondary: "bg-[#C2D8FA]",
      background: "bg-[#E6EFFD]",
      color: "text-[#013685]",
      color_secondary: "text-[#0D4491]",
      color_divider: "text-[#C7DEFF]",
    },
    rejected: {
      border: "b-[#FBA0A5]",
      background_secondary: "bg-[#FDCACD]",
      background: "bg-[#FEE9EA]",
      color: "text-[#8C131A]",
      color_secondary: "text-[#8C131A]",
      color_divider: "text-[#FDCACD]",
    },
    confirmed: {
      border: "b-[#B5E69D]",
      background_secondary: "bg-[#D5F1C8]",
      background: "bg-[#EEF9E8]",
      color: "text-[#2F700F]",
      color_secondary: "text-[#2F700F]",
      color_divider: "text-[#D5F1C8]",
    },
  };

  const statusTextObject = {
    pending: "Таны мэдээллийг ажлын 1 өдрийн дотор хянаж хариу илгээнэ.",
    changed:
      "Таны мэдээлэл засах хүсэлтийг шалгаж байна. Баталгаажих хүртэл хуучин мэдээлэл худалдан авалтын ажилтанд харагдана.",
    rejected: data.registrationRejectionInfo,
    confirmed: "Таны мэдээлэл амжилттай шинэчлэгдлээ. ",
  };

  const statusDates = {
    rejected: data.rejectedDate,
    pending: data.lastModifiedBySupplierDate,
    confirmed: data.qualificationInfoDate,
    changed: data.lastModifiedBySupplierDate,
    empty: data.lastModifiedBySupplierDate,
  };

  let statusText = statusTextObject[data.qualificationInfo];
  let _style = style[data.qualificationInfo];
  let statusDate = statusDates[data.qualificationInfo];
  let Icon = InfoCirlce;

  if (data.qualificationInfo === "confirmed") {
    Icon = CheckCircle;
    if (data.softRejectReason) {
      statusText = data.softRejectReason;
      _style = style["rejected"];
      statusDate = statusDates["rejected"];
      Icon = InfoCirlce;
    }
  }

  return (
    <div
      className={cn(
        "flex w-full gap-x-4 rounded-lg border-[0.5px] p-3",
        _style.border,
        _style.background,
        _style.color,
      )}
    >
      <div
        className={cn("h-9 w-9 rounded-lg p-1.5", _style.background_secondary)}
      >
        <Icon className="h-6 w-6" />
      </div>

      <span
        className={cn(
          "self-center whitespace-normal break-words text-sm",
          _style.color,
        )}
        dangerouslySetInnerHTML={{
          __html: statusText,
        }}
      />
      <div className="ml-auto flex h-5 w-full flex-1 justify-end gap-4 self-center text-nowrap text-xs leading-5">
        <span className={cn("flex items-center gap-2", _style.color_secondary)}>
          <Calendar className="h-4 w-4" />
          {formattedDateTime(statusDate)}
        </span>
        <span>
          <span className={_style.color_divider}>|</span>
        </span>
        <span className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          <span>7711-1234</span>
        </span>
        <span className="flex items-center gap-2">
          <Envelope className="h-4 w-4" />
          <span>supplier@mcs.mn</span>
        </span>
      </div>
    </div>
  );
}
