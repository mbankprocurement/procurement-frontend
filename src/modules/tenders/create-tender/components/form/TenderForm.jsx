import { Form, Card, Divider, Switch } from "antd";

import {
  DocumentIconLinear,
  FileExportIcon,
  FileImportIcon,
  FileTextIcon,
  ListIcon,
} from "@/assets/icons";
import { CreateTenderFields } from "../fields";
import { CountBadge } from "@common/components";

const CARD_CLASS_NAMES = {
  header: "p-3",
  body: "p-4",
};

const CardTitle = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-2">
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6EFFD] p-1.5">
      <Icon className="text-[#015EEA]" />
    </div>
    <span>{title}</span>
  </div>
);

const BuyerDocsCount = () => {
  const form = Form.useFormInstance();
  const buyerDocs = Form.useWatch("buyerDocs", form);
  return (
    <div className="flex gap-2">
      <span>Нийлүүлэгчид өгөх баримт бичиг</span>
      <CountBadge
        count={buyerDocs?.length}
        classNames={{
          text: "font-normal",
        }}
      />
    </div>
  );
};

const SupplierDocsCount = () => {
  const form = Form.useFormInstance();
  const supplierDocs = Form.useWatch("supplierDocs", form);
  return (
    <div className="flex gap-2">
      <span>Нийлүүлэгчээс авах баримт бичиг</span>
      <CountBadge
        count={supplierDocs?.length}
        classNames={{
          text: "font-normal",
        }}
      />
    </div>
  );
};

export function TenderForm() {
  const form = Form.useFormInstance();

  const showRfq = Form.useWatch("showRfq", form);

  return (
    <div className="max-h-[calc(100vh-184px)] space-y-6 overflow-y-scroll px-[50px] py-6">
      <Card
        classNames={CARD_CLASS_NAMES}
        title={<CardTitle title="Ерөнхий мэдээлэл" icon={FileTextIcon} />}
        size="small"
      >
        <CreateTenderFields.SubscriberFields />

        <Divider className="my-4" />
        <CreateTenderFields.DateFields />

        <Divider className="my-4" />
        <CreateTenderFields.CommonFields />

        <Divider className="my-4" />
        <CreateTenderFields.DeliveryFields />
      </Card>

      <Card
        classNames={CARD_CLASS_NAMES}
        title={
          <CardTitle title="Дэлгэрэнгүй мэдээлэл" icon={DocumentIconLinear} />
        }
        size="small"
      >
        <CreateTenderFields.GeneralInfoFields />
      </Card>

      <Card
        classNames={CARD_CLASS_NAMES}
        title={
          <CardTitle title="Нийлүүлэгчид тавих шаардлага" icon={ListIcon} />
        }
        size="small"
      >
        <CreateTenderFields.SupplierRequirements />
      </Card>

      <Card
        classNames={CARD_CLASS_NAMES}
        title={<CardTitle title="Үнийн санал" icon={ListIcon} />}
        size="small"
        extra={
          <Form.Item name="showRfq" noStyle>
            <Switch />
          </Form.Item>
        }
      >
        {showRfq && <CreateTenderFields.RfqEntrySection />}
      </Card>

      <Card
        classNames={CARD_CLASS_NAMES}
        className="w-full"
        title={<CardTitle title={<BuyerDocsCount />} icon={FileExportIcon} />}
        size="small"
      >
        <CreateTenderFields.BuyerDocuments />
      </Card>

      <Card
        classNames={CARD_CLASS_NAMES}
        className="w-full"
        title={
          <CardTitle title={<SupplierDocsCount />} icon={FileImportIcon} />
        }
        size="small"
      >
        <CreateTenderFields.SupplierDocuments />
      </Card>
    </div>
  );
}
