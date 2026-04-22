import { Card, Col, Row, Form, Flex, Divider, Switch, Select } from "antd";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import Editor from "ckeditor5-custom-build";

import {
  DocumentIconLinear,
  FileExportIcon,
  FileTextIcon,
  ListIcon,
} from "@/assets/icons";
import { CountBadge, InfoBox } from "@/modules/common/components";
import { SelectDate } from "@/modules/tenders/create-tender/components/fields/DeliveryFields/SelectDate";
import { CreateTenderFields } from "@/modules/tenders/create-tender/components/fields";
import { useShortlistedSuppliers } from "../../hooks";
import { SelectDatePicker } from "@/modules/tenders/create-tender/components/fields/DateFields";
import { getCommonaltyKindLabel } from "@/modules/companies/utils";
import dayjs from "dayjs";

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

const SelectSuppliers = ({ suppliers, ...props }) => {
  const { suppliers: shortlistedSuppliers, loading } =
    useShortlistedSuppliers(suppliers);

  const options = shortlistedSuppliers?.map((supplier = {}) => {
    const { _id, basicInfo } = supplier;
    const { name, commonaltyKind } = basicInfo;
    const label = `${name} ${getCommonaltyKindLabel(commonaltyKind)}`;

    return {
      value: _id,
      label,
    };
  });

  return (
    <Select
      {...props}
      disabled
      loading={loading}
      mode="multiple"
      options={options}
    />
  );
};

/**
 * Form component for creating/editing reproposals
 */
export const ReproposalForm = () => {
  const form = Form.useFormInstance();

  const shortlistedSuppliers = form.getFieldValue("shortlistedSuppliers");
  const showRfq = Form.useWatch("showRfq", form);

  return (
    <div className="space-y-6">
      {/* General Information Card */}
      <Card
        classNames={CARD_CLASS_NAMES}
        title={<CardTitle title="Ерөнхий мэдээлэл" icon={FileTextIcon} />}
      >
        <Row gutter={[24, 16]}>
          <Col span={8}>
            <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
              Урилга илгээх нийлүүлэгчид
            </h4>
          </Col>
          <Col span={16}>
            <Form.Item
              name="shortlistedSuppliers"
              label={
                <Flex gap="small">
                  <span>Нийлүүлэгч</span>
                  <CountBadge count={shortlistedSuppliers?.length} />
                </Flex>
              }
              rules={[{ required: true, message: "Нийлүүлэгч сонгоно уу" }]}
            >
              <SelectSuppliers suppliers={shortlistedSuppliers} />
            </Form.Item>
          </Col>
        </Row>
        <Divider className="my-4" />

        <Row gutter={[24, 16]}>
          <Col span={8}>
            <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
              Дахин санал авах огноо
            </h4>
          </Col>
          <Col span={16}>
            <Flex gap="large" className="w-full">
              <Form.Item
                name={["period", "startDate"]}
                label="Эхлэх огноо"
                required
                className="w-full"
              >
                <SelectDate disabled={true} />
              </Form.Item>
              <Form.Item
                name={["period", "endDate"]}
                label="Хаах огноо"
                rules={[
                  {
                    required: true,
                    message: "Дуусах огноо сонгоно уу!",
                  },
                ]}
                className="w-full"
              >
                <SelectDatePicker minDate={dayjs().add(1, "d")} />
              </Form.Item>
            </Flex>
          </Col>
        </Row>
      </Card>

      {/* Detailed Information Card */}
      <Card
        classNames={CARD_CLASS_NAMES}
        title={
          <CardTitle title="Дэлгэрэнгүй мэдээлэл" icon={DocumentIconLinear} />
        }
        size="small"
      >
        <InfoBox
          message=" Та бараа, үйлчилгээний тодорхойлолт, тоо хэмжээ, нийлүүлэх хугацаа гэх
        мэт мэдээллийг бичнэ үү, мөн хүснэгт оруулах бол word-с хуулна уу."
        />
        <Form.Item
          name="invitationLetter"
          valuePropName="data"
          getValueFromEvent={(_, editor) => editor.getData()}
          rules={[
            {
              required: true,
              message: () => (
                <span className="mt-1">Дэлгэрэнгүй мэдээлэл оруулна уу!</span>
              ),
            },
          ]}
          className="mt-4"
        >
          <CKEditor editor={Editor} />
        </Form.Item>
      </Card>

      {/* RFQ Card */}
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

      {/* Buyer Documents Card */}
      <Card
        classNames={CARD_CLASS_NAMES}
        className="w-full"
        title={<CardTitle title={<BuyerDocsCount />} icon={FileExportIcon} />}
        size="small"
      >
        <CreateTenderFields.BuyerDocuments />
      </Card>

      {/* Supplier Documents Card */}
      <Card
        classNames={CARD_CLASS_NAMES}
        className="w-full"
        title={
          <CardTitle title={<SupplierDocsCount />} icon={FileExportIcon} />
        }
        size="small"
      >
        <CreateTenderFields.SupplierDocuments />
      </Card>
    </div>
  );
};
