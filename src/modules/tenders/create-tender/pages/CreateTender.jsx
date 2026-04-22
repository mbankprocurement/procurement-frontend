import { Form, App } from "antd";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

import { tendersCommonInitialValues } from "@/modules/tenders/consts";
import { useTenderCreate } from "@/modules/tenders/hooks/create/useTenderCreate";
import {
  TenderForm,
  TenderFormHeader,
  SubmitTender,
  transformFormToPayload,
} from "../components/form";
import { FIELD_KEYS } from "../constants";

const MODAL_LABEL = "Нийтлэх";

const FORM_INITIAL_VALUES = {
  ...tendersCommonInitialValues,
  showRfq: true,
  rfqType: "unitPrice",
  rfq: [{ key: 0, [FIELD_KEYS.CURRENCY]: "mnt" }],
  delivery: {
    manualLocations: [""],
    locations: [null],
    locationType: "selected",
  },
};

const VALIDATE_MESSAGES = {
  required: "${label} оруулна уу!",
};

const SCROLL_CONFIG = {
  behavior: "smooth",
  block: "start",
  focus: true,
};

function CreateTender() {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const { createTender, loading } = useTenderCreate();

  const buildPayload = useCallback(() => {
    const { showRfq, rfqType, rfq, ...cleanFormValues } = form.getFieldsValue();
    const payload = transformFormToPayload(cleanFormValues);

    if (showRfq) {
      payload.rfq = {
        type: rfqType,
        products: rfq,
      };
    }

    return payload;
  }, [form]);

  const handleSubmit = useCallback(() => {
    const payload = buildPayload();

    createTender({
      variables: {
        input: payload,
      },
      onCompleted() {
        message.success("Амжилттай");
        navigate("/tenders?status=create");
      },
      onError() {
        message.error("Алдаа гарлаа.");
      },
    });

    setIsModalOpen(false);
  }, [buildPayload, createTender, message, navigate]);

  const handleFinish = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  return (
    <Form
      name="createTender"
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      initialValues={FORM_INITIAL_VALUES}
      validateMessages={VALIDATE_MESSAGES}
      scrollToFirstError={SCROLL_CONFIG}
    >
      <TenderFormHeader title="Шинэ зар нийтлэх" />
      <TenderForm />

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
            open={isModalOpen}
            setOpen={setIsModalOpen}
            label={MODAL_LABEL}
            loading={loading}
            onOk={handleSubmit}
          />
        </div>
      </div>
    </Form>
  );
}

export { CreateTender as Component };
