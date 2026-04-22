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

const CARD_STYLES = {
  header: {
    padding: "12px",
  },
  body: {
    padding: "12px",
  },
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
    <div className="flex max-h-[calc(100vh-169px)] flex-col gap-6 overflow-y-scroll py-4">
      <Card
        styles={CARD_STYLES}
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
        styles={CARD_STYLES}
        title={
          <CardTitle title="Дэлгэрэнгүй мэдээлэл" icon={DocumentIconLinear} />
        }
        size="small"
      >
        <CreateTenderFields.GeneralInfoFields />
      </Card>

      <Card
        styles={CARD_STYLES}
        title={
          <CardTitle title="Нийлүүлэгчид тавих шаардлага" icon={ListIcon} />
        }
        size="small"
      >
        <CreateTenderFields.SupplierRequirements />
      </Card>

      <Card
        styles={CARD_STYLES}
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
        styles={CARD_STYLES}
        className="w-full"
        title={<CardTitle title={<BuyerDocsCount />} icon={FileExportIcon} />}
        size="small"
      >
        <CreateTenderFields.BuyerDocuments />
      </Card>

      <Card
        styles={CARD_STYLES}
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
