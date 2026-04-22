import { formattedDateTime } from "@modules/common/utils";
import ResponseTag from "@/modules/tenders/shared/components/ResponseTag";

export default function TenderCardFooter({ registerDate, status }) {
  if (!status) {
    return (
      <div className="text-xs text-[#616161]">
        Бүртгэл хаах огноо: {formattedDateTime(registerDate)}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between">
      <ResponseTag status={status} />
      <div className="text-xs text-[#616161]"></div>
    </div>
  );
}
