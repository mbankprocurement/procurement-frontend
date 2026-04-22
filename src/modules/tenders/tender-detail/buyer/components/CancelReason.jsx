import { Calendar, Envelope, InfoCircle } from "@assets/icons";
import { formattedDateTime } from "@common/utils";

const DisplayInnerReason = ({ tender }) => {
  return (
    <section role="group" className="mb-3">
      <div className="rounded-lg border-[0.5px] border-[#111] bg-[#1111110D] p-3 ">
        <div className="flex justify-between">
          <div className="flex gap-4">
            <div className="self-top flex h-9 w-9 items-center justify-center rounded-lg bg-[#1111110D] p-1.5">
              <InfoCircle className="h-5 w-5 text-[#616161]" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-0.5">
                <h4 className="m-0 font-semibold text-[#616161]">
                  Дотоодын тэмдэглэл
                </h4>
                <p className="m-0 text-[#616161]">{tender.innerCancelReason}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 self-center">
            <div className="flex items-center gap-2">
              <Calendar className="text-[#616161]" />
              <span className="text-nowrap text-xs leading-5 text-[#616161]">
                {formattedDateTime(tender.canceledDate)}
              </span>
            </div>
            <span className="text-xs text-[#1111110D]">|</span>
            <div className="flex items-center gap-2">
              <Envelope className="text-[#616161]" />
              <span className="text-xs leading-5 text-[#616161]">
                {tender.canceledAdminEmail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function CancelReason({ tender, type = "all" }) {
  if (type === "inner") {
    return <DisplayInnerReason tender={tender} />;
  }

  return (
    <section role="group" className="py-4">
      <div className="rounded-lg border-[0.5px] border-[#FBA0A5] bg-[#FEE9EA] p-3 ">
        <div className="flex justify-between">
          <div className="flex gap-4">
            <div className="self-top flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDCACD] p-1.5">
              <InfoCircle className="h-5 w-5 text-[#8C131A]" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-0.5">
                <h4 className="m-0 font-semibold text-[#8C131A]">
                  Нийлүүлэгчид илгээсэн тайлбар
                </h4>
                <p className="m-0 text-[#8C131A]">{tender.cancelReason}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 self-center">
            <div className="flex items-center gap-2">
              <Calendar className="text-[#8C131A]" />
              <span className="text-nowrap text-xs leading-5 text-[#8C131A]">
                {formattedDateTime(tender.canceledDate)}
              </span>
            </div>
            <span className="text-xs text-[#FDCACD]">|</span>
            <div className="flex items-center gap-2">
              <Envelope className="text-[#8C131A]" />
              <span className="text-xs leading-5 text-[#8C131A]">
                {tender.canceledAdminEmail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
