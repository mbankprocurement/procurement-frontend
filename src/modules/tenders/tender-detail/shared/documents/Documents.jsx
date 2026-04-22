import { Card } from "antd";
import { Loading, InfoBox } from "@common/components";
import { formattedDateTime } from "@common/utils";
import { RfqTable } from "../rfq";

import { useTenderDocuments } from "./hooks/use-tender-documents";
import InvitationDocsList from "./lists/InvitationDocsList";
import RequestedDocsList from "./lists/RequestedDocsList";

const InvitationDocs = ({ documents }) => {
  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      <div className="space-y-2">
        <h4 className="text-base font-semibold">
          Урилгын хавсралт баримт бичиг
        </h4>

        <p>
          Дараах баримт бичиг нь урилгын салшгүй хэсэг болно. Нийлүүлэгч та
          баримт бичигтэй танилцаж, үнийн саналаа өгнө үү.
        </p>
      </div>

      <div className="mt-4" />

      <InvitationDocsList documents={documents} />
    </Card>
  );
};

const RequestedDocs = ({ documents, tender }) => {
  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      <div className="flex flex-col gap-4">
        <h4 className="text-base font-semibold">Үнийн санал өгөх</h4>
        <p>
          Захиалагчаас өгсөн хавсралттай танилцаж, дараах баримт бичгийг
          бүрдүүлэн зөвхөн нийлүүлэгчийн порталаар саналаа илгээнэ үү. Порталаас
          өөр сувгаар илгээсэн саналыг хүчингүйд тооцно.
          <br />
          Хугацаа хэтэрсэн тохиолдолд системд санал өгөх боломжгүй болохыг
          анхаарна уу.
        </p>
        <InfoBox
          message={`Үнийн санал өгөх эцсийн хугацаа: 
                  ${formattedDateTime(tender.closeDate)}`}
        />
        <RequestedDocsList documents={documents} />
      </div>
    </Card>
  );
};

const RfqDocs = ({ rfq }) => {
  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      <div className="flex flex-col gap-4">
        <h4 className="text-base font-semibold">
          Нийлүүлэгчээс авах үнийн санал
        </h4>

        <RfqTable rfq={rfq} />
      </div>
    </Card>
  );
};

export default function Documents({ tender }) {
  const { tenderDocuments, loading, error } = useTenderDocuments();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return "Алдаа гарлаа";
  }

  const { buyerDocs, supplierDocs, rfq } = tenderDocuments;

  return (
    <div className="flex flex-col gap-6">
      <InvitationDocs documents={buyerDocs} />

      {rfq && <RfqDocs rfq={rfq} />}

      <RequestedDocs documents={supplierDocs} tender={tender} />
    </div>
  );
}
