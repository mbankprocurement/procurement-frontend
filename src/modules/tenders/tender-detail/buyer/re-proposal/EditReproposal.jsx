import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Form, App } from "antd";
import dayjs from "dayjs";

import { Loading } from "@/modules/common/components";
import {
  TenderFormHeader,
  SubmitTender,
} from "@/modules/tenders/create-tender/components/form";

import { ReproposalForm } from "./components";
import { DEFAULT_REPROPOSAL_FORM_VALUES } from "./constants";
import { useUpdateTenderInvitation, useTenderInvitation } from "./hooks";

const getInitialValues = (tenderInvitation) => {
  const startDate = dayjs(tenderInvitation?.period?.startDate);
  const endDate = dayjs(tenderInvitation?.period?.endDate);

  const formattedBuyerDocs =
    tenderInvitation?.buyerDocs?.map((doc, index) => ({
      ...doc,
      key: index + 1,
    })) || [];

  const formattedSupplierDocs =
    tenderInvitation?.supplierDocs?.map((doc, index) => ({
      ...doc,
      key: index + 1,
    })) || [];

  return {
    ...DEFAULT_REPROPOSAL_FORM_VALUES,
    ...tenderInvitation,
    buyerDocs: formattedBuyerDocs,
    supplierDocs: formattedSupplierDocs,
    period: {
      startDate,
      endDate,
    },
    rfqType: tenderInvitation?.rfq?.type,
    rfq: tenderInvitation?.rfq?.products,
  };
};

function EditReproposal() {
  const [open, setOpen] = useState(false);
  const { tenderInvitation, loading } = useTenderInvitation();
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();

  const { updateTenderInvitation, loading: editLoading } =
    useUpdateTenderInvitation();

  const handleSubmit = useCallback(() => {
    const { showRfq, rfqType, rfq, ...rest } = form.getFieldsValue();

    const rfqValues = {};
    if (showRfq) {
      rfqValues.rfq = {
        type: rfqType,
        products: rfq,
      };
    }

    updateTenderInvitation({
      variables: {
        input: {
          ...rest,
          ...rfqValues,
        },
        _id: tenderInvitation?._id,
      },
      onCompleted() {
        message.success("Амжилттай");
        navigate(`/tenders/${tenderInvitation?.tender}?tab=6`);
      },
      onError() {
        message.error("Алдаа гарлаа.");
      },
    });
    setOpen(false);
  }, [form, updateTenderInvitation, tenderInvitation, message, navigate]);

  const handleFinish = useCallback(() => {
    setOpen(true);
  }, []);

  if (!tenderInvitation) {
    return null;
  }

  if (loading) return <Loading />;

  const initialValues = getInitialValues(tenderInvitation);

  return (
    <Form
      name="Edit tender invitation"
      layout="vertical"
      form={form}
      initialValues={initialValues}
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      scrollToFirstError={{
        behavior: "smooth",
        block: "start",
        focus: true,
      }}
      onFinish={handleFinish}
    >
      <TenderFormHeader title="Дахин санал авах" />

      <div className="max-h-[calc(100vh-184px)] space-y-6 overflow-y-scroll px-[50px] py-6">
        <ReproposalForm />
      </div>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "12px 50px",
          position: "sticky",
          top: 0,
          zIndex: 1,
          width: "100%",
          display: "flex",
          border: "0.5px solid #E8E8E8",
        }}
      >
        <div className="ml-auto">
          <SubmitTender
            open={open}
            setOpen={setOpen}
            label={"Нийтлэх"}
            loading={editLoading}
            onOk={handleSubmit}
          />
        </div>
      </div>
    </Form>
  );
}

export { EditReproposal as Component };
