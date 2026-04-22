import { Form, App } from "antd";
import { useState, useCallback } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import {
  TenderFormHeader,
  SubmitTender,
} from "@/modules/tenders/create-tender/components/form";

import { useCreateTenderInvitation } from "./hooks";
import { ReproposalForm } from "./components";
import { DEFAULT_REPROPOSAL_FORM_VALUES } from "./constants";

function PublishReproposal() {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id: tenderId } = useParams();
  const { state } = useLocation();

  const { createTenderInvitation, loading } = useCreateTenderInvitation();

  const handleSubmit = useCallback(() => {
    const { showRfq, rfqType, rfq, ...cleanFormValues } = form.getFieldsValue();

    if (showRfq) {
      cleanFormValues.rfq = {
        type: rfqType,
        products: rfq,
      };
    }

    createTenderInvitation({
      variables: {
        input: cleanFormValues,
        tenderId,
      },
      onCompleted() {
        message.success("Амжилттай");
        navigate(`/tenders/${tenderId}?tab=5`);
        setOpen(false);
      },
      onError() {
        message.error("Алдаа гарлаа.");
      },
    });
  }, [createTenderInvitation, form, message, navigate, tenderId]);

  const handleFinish = useCallback(() => {
    setOpen(true);
  }, []);

  if (!state) {
    return null;
  }

  const initialValues = {
    ...DEFAULT_REPROPOSAL_FORM_VALUES,
    shortlistedSuppliers: state?.shortListedSuppliers,
  };

  return (
    <Form
      name="publishReproposal"
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={handleFinish}
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      scrollToFirstError={{
        behavior: "smooth",
        block: "start",
        focus: true,
      }}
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
            loading={loading}
            onOk={handleSubmit}
          />
        </div>
      </div>
    </Form>
  );
}

export { PublishReproposal as Component };
