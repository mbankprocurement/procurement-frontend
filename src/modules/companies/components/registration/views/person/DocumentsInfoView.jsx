import { Card, Button, Form } from "antd";
import { useState } from "react";

import { EditIconLinear, File } from "../../../../../../assets/icons";
import FormModal from "../../components/FormModal";
import DocumentsForm from "../../forms/person/DocumentsForm";
import { DocumentList, processDocuments } from "../../components/DocumentList";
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

function CardTitle({ data }) {
  const { identityCardFace, identityCardBack } = data.basicInfo || {};
  const description = data.activityInfo?.description;

  const documentsTotalCount = [
    ...(identityCardFace || []),
    ...(identityCardBack || []),
    ...(description || []),
  ].reduce((acc, cur) => {
    if (cur.kind === "D") {
      return acc;
    }
    return acc + 1;
  }, 0);

  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <File className="h-5 w-5" />
      </div>
      <div className="flex gap-2">
        <div className="text-sm font-bold text-[#2A2A2A]">
          Баримт бичгийн хуулбар
        </div>

        <CountBadge count={documentsTotalCount} />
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

  const modalTitle = "Холбоо барих";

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
        <DocumentsForm formData={formData} form={form} />
      </FormModal>
    </>
  );
}

function CardBody({ data, oldData }) {
  const { identityCardFace, identityCardBack } = data.basicInfo || {};
  const {
    identityCardFace: _identityCardFace,
    identityCardBack: _identityCardBack,
  } = oldData?.basicInfo || {};

  let registrationDocuments = [
    ...(identityCardFace || []),
    ...(identityCardBack || []),
  ];

  let description = data.activityInfo?.description;
  let showDescription = description?.length > 0;

  if (oldData) {
    registrationDocuments = [
      ...processDocuments(identityCardFace, _identityCardFace),
      ...processDocuments(identityCardBack, _identityCardBack),
    ];
    description = processDocuments(
      description,
      oldData.activityInfo?.description,
    );

    if (Array.isArray(data.activityInfo?.description)) {
      showDescription = true;
    }
  }

  return (
    <div className="flex flex-col gap-y-4">
      {
        <ShowField
          value={
            Array.isArray(data.basicInfo?.identityCardFace) ||
            Array.isArray(data.basicInfo?.identityCardBack)
          }
          render={() => (
            <div className="flex flex-col gap-2">
              <span className="text-sm text-[#111111E5]">Иргэний үнэмлэх</span>
              <DocumentList
                documents={registrationDocuments}
                notCalculate={true}
              />
            </div>
          )}
        />
      }
      {
        <ShowField
          value={showDescription}
          render={() => (
            <div className="flex flex-col gap-2">
              <span className="text-sm text-[#111111E5]">
                Үйл ажиллагааны танилцуулга
              </span>
              <DocumentList documents={description} notCalculate={true} />
            </div>
          )}
        />
      }
    </div>
  );
}
