import { Card, Button, Form } from "antd";
import { EditIconLinear, File } from "../../../../../../assets/icons";
import { useState } from "react";
import FormModal from "../../components/FormModal";
import DocumentsInfoForm from "../../forms/companies/DocumentsInfoForm";

import {
  computeFinalDocuments,
  DocumentList,
} from "../../components/DocumentList";
import { ShowField } from "../../components/ShowField";
import { CountBadge } from "../../../../../common/components";

export function DocumentsInfoView({
  formData,
  formDisabled,
  hideForm,
  oldData,
}) {
  return (
    <Card
      title={<CardTitle data={formData} oldData={oldData} />}
      extra={
        !hideForm && (
          <CardExtra formData={formData} formDisabled={formDisabled} />
        )
      }
    >
      <CardBody data={formData} oldData={oldData} />
    </Card>
  );
}

function CardTitle({ data, oldData }) {
  const certificateOfRegistration =
    computeFinalDocuments({
      documents: data?.basicInfo?.certificateOfRegistration,
      oldDocuments: oldData?.basicInfo?.certificateOfRegistration,
    }) || [];

  const specialPermitInfo =
    computeFinalDocuments({
      documents: data?.basicInfo?.specialPermitInfo,
      oldDocuments: oldData?.basicInfo?.specialPermitInfo,
    }) || [];

  const distributorCertificationInfo =
    computeFinalDocuments({
      documents: data?.basicInfo?.distributorCertificationInfo,
      oldDocuments: oldData?.basicInfo?.distributorCertificationInfo,
    }) || [];

  const filteredDocuments = [
    ...certificateOfRegistration,
    ...specialPermitInfo,
    ...distributorCertificationInfo,
  ].filter((doc) => {
    return doc.kind !== "D";
  });

  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <File className="h-5 w-5" />
      </div>
      <div className="flex gap-2">
        <div className="text-sm font-bold text-[#2A2A2A]">
          Баримт бичгийн хуулбар
        </div>
        <CountBadge count={filteredDocuments?.length} />
      </div>
    </div>
  );
}

function CardExtra({ formData, formDisabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const onCancel = () => {
    setIsOpen(false);
  };

  const onOk = () => {
    setIsOpen(false);
  };

  const modalTitle = "Баримт бичгийн хуулбар засах";

  const [form] = Form.useForm();

  return (
    <>
      <Button
        icon={<EditIconLinear className="h-5 w-5 hover:text-secondary-blue" />}
        onClick={() => setIsOpen(true)}
        disabled={formDisabled}
        className="disabled:text-[#11111140]"
      >
        <span className="hidden sm:block">Засах</span>
      </Button>
      <FormModal
        open={isOpen}
        onCancel={onCancel}
        onOk={onOk}
        data={formData}
        form={form}
        modalTitle={modalTitle}
      >
        <DocumentsInfoForm formData={formData} form={form} />
      </FormModal>
    </>
  );
}
function CardBody({ data, oldData }) {
  const { basicInfo = {} } = data;
  const oldBasicInfo = oldData?.basicInfo || {};

  const documentSections = [
    {
      key: "certificateOfRegistration",
      label: "Улсын бүртгэлийн гэрчилгээ",
    },
    {
      key: "specialPermitInfo",
      label: "Тусгай зөвшөөрөл",
    },
    {
      key: "distributorCertificationInfo",
      label: "Нэмэлт баримт бичиг",
    },
  ];

  return (
    <div className="flex flex-col gap-y-4">
      {documentSections.map(({ key, label }) => {
        const current = basicInfo[key];
        const old = oldBasicInfo[key];

        const shouldRender = Array.isArray(current);

        return (
          <ShowField
            key={key}
            value={shouldRender}
            render={() => (
              <div className="flex flex-col gap-2">
                <span className="text-sm text-[#111111E5]">{label}</span>
                <DocumentList documents={current || []} oldDocuments={old} />
              </div>
            )}
          />
        );
      })}
    </div>
  );
}
