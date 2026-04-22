import { Form, App } from "antd";
import dayjs from "dayjs";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useCallback, useMemo } from "react";

import { Loading } from "@common/components";
import { useTenderDetail } from "@/modules/tenders/hooks/detail/useTenderDetail";
import { useEditTender } from "@/modules/tenders/hooks/create/useTenderCreate";
import {
  TenderForm,
  TenderFormHeader,
  SubmitTender,
  transformFormToPayload,
} from "../components/form";

const MODAL_LABEL = "Батлах";

const getInitialValues = (tenderDetail) => {
  if (!tenderDetail) return {};

  const {
    publishDate,
    registerDate,
    closeDate,
    buyerDocs,
    supplierDocs,
    delivery,
    requirements,
    subscriber,
    accessOfficer,
    rfq,
  } = tenderDetail;

  const formattedDateValues = {
    publishDate: publishDate ? dayjs(publishDate) : null,
    registerDate: registerDate ? dayjs(registerDate) : null,
    closeDate: closeDate ? dayjs(closeDate) : null,
  };

  const formattedBuyerDocs =
    buyerDocs?.map((doc, index) => ({
      ...doc,
      key: index + 1,
    })) || [];

  const formattedSupplierDocs =
    supplierDocs?.map((doc, index) => ({
      ...doc,
      key: index + 1,
    })) || [];

  const formattedDelivery = {};
  if (delivery) {
    Object.assign(formattedDelivery, {
      locations: delivery.locations?.map((loc) => loc._id) || [],
      manualLocations: delivery.manualLocations?.map((loc) => loc) || [],
      startDate: delivery.startDate ? dayjs(delivery.startDate) : null,
      endDate: delivery.endDate ? dayjs(delivery.endDate) : null,
      kind: delivery.kind,
      locationType: delivery.locationType,
    });
  }

  // 4. Format Requirements
  const requirementsMap = {};
  const requirementAttributes = {};

  if (requirements) {
    requirements.forEach(({ key, isSelected, attributes }) => {
      requirementsMap[key] = isSelected;
      if (attributes) {
        Object.assign(requirementAttributes, attributes);
      }
    });
  }

  const formattedRfq = {};
  if (rfq) {
    formattedRfq.rfqType = rfq.type;
    formattedRfq.rfq = rfq.products;
    formattedRfq.showRfq = true;
  }

  return {
    ...tenderDetail,
    ...formattedDateValues,
    ...requirementAttributes,
    ...formattedRfq,
    requirements: requirementsMap,
    delivery: formattedDelivery,
    isEditing: true,
    buyerDocs: formattedBuyerDocs,
    supplierDocs: formattedSupplierDocs,
    subscriber: subscriber?._id,
    accessOfficer: accessOfficer?._id,
    accessOfficerRole: accessOfficer?.position,
    accessOfficerPhone: accessOfficer?.phoneNumber,
  };
};

function EditTender() {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id: tenderId } = useParams();

  const [open, setOpen] = useState(false);

  const { tenderDetail, loading, error } = useTenderDetail();
  const { editTender, loading: editLoading } = useEditTender();

  const initialValues = useMemo(
    () => getInitialValues(tenderDetail),
    [tenderDetail],
  );

  const handleSubmit = useCallback(() => {
    const { showRfq, rfqType, rfq, ...cleanFormValues } = form.getFieldsValue();
    const payload = transformFormToPayload(cleanFormValues);

    if (showRfq) {
      payload.rfq = {
        type: rfqType,
        products: rfq,
      };
    }

    editTender({
      variables: {
        ...payload,
        tenderId,
      },
      onCompleted() {
        message.success("Амжилттай");
        navigate(`/tenders/${tenderId}`);
      },
      onError(err) {
        console.error(err);
        message.error(err.message.replace("Error:", ""));
      },
    });
  }, [form, editTender, tenderId, message, navigate]);

  const handleFinish = useCallback(() => {
    setOpen(true);
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        {error.message}
      </div>
    );
  }

  return (
    <Form
      name="editTender"
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      initialValues={initialValues}
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      scrollToFirstError={{
        behavior: "smooth",
        block: "start",
        focus: true,
      }}
    >
      <TenderFormHeader title="Зар засах" />
      <TenderForm />

      <div className="sticky top-0 z-[1] flex w-full border border-[#E8E8E8] bg-white px-[50px] py-3 shadow-sm">
        <div className="ml-auto">
          <SubmitTender
            open={open}
            setOpen={setOpen}
            label={MODAL_LABEL}
            loading={editLoading}
            onOk={handleSubmit}
          />
        </div>
      </div>
    </Form>
  );
}

export { EditTender as Component };
