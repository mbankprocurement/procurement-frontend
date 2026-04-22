import { Divider } from "antd";
import { InfoBox } from "@/modules/common/components";
import { formattedDateTime } from "@/modules/common/utils";
import InvitationDocuments from "@modules/tenders/tender-detail/shared/documents/lists/InvitationDocsList";
import RequestedDocuments from "@modules/tenders/tender-detail/shared/documents/lists/RequestedDocsList";
import { RfqTable } from "@/modules/tenders/tender-detail/shared";

/**
 * Component for displaying invitation details
 */
export const InvitationView = ({ tenderInvitation }) => {
  const { invitationLetter, buyerDocs, supplierDocs, period, rfq } =
    tenderInvitation;

  return (
    <div className="space-y-4 bg-white">
      {/* General Information */}
      <div className="flex flex-col gap-4">
        <h4 className="text-base">Ерөнхий мэдээлэл</h4>
        <div
          dangerouslySetInnerHTML={{
            __html: invitationLetter,
          }}
        />
      </div>

      <Divider className="m-0" />

      {/* Buyer Documents */}
      <div className="flex flex-col gap-4">
        <div>
          <h4 className="text-base">Урилгын хавсралт баримт бичиг</h4>
          <p className="mt-1 text-[#717680]">
            Дараах баримт бичиг нь урилгын салшгүй хэсэг болно. Нийлүүлэгч та
            баримт бичигтэй танилцаж, үнийн саналаа өгнө үү.
          </p>
        </div>

        <InvitationDocuments documents={buyerDocs} />
      </div>

      <Divider className="m-0" />

      {/* RFQ Section */}
      <div className="flex flex-col gap-4">
        <h4 className="text-base">Нийлүүлэгчээс авах үнийн санал</h4>
        <RfqTable rfq={rfq} />
      </div>

      {/**
       * Suppliers document section
       */}
      <div className="flex flex-col gap-4">
        <div>
          <h4 className="text-base">Нийлүүлэгч бүрдүүлэх баримт бичиг</h4>
          <p className="mt-1 text-[#717680]">
            Захиалагчаас өгсөн хавсралттай танилцаж, дараах баримт бичгийг
            бүрдүүлэн зөвхөн нийлүүлэгчийн порталаар саналаа илгээнэ үү.
            Порталаас өөр сувгаар илгээсэн саналыг хүчингүйд тооцно. Хугацаа
            хэтэрсэн тохиолдолд системд санал өгөх боломжгүй болохыг анхаарна
            уу.
          </p>
        </div>
        <InfoBox
          message={`Үнийн санал өгөх эцсийн хугацаа: ${formattedDateTime(period?.endDate)}`}
        />
        <RequestedDocuments documents={supplierDocs} />
      </div>
    </div>
  );
};
