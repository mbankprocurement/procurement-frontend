import { Form } from "antd";
import { useCallback, useState } from "react";

import { Container } from "@/components/ui/container";
import { TenderForm, SubmitTender } from "../components/form";
import TenderFormTitle from "../components/form/TenderFormTitle";
import { useTenderFormSubmit } from "../base/useTenderFormSubmit";
import CreateTenderDraftButton from "../../publish-tender/components/actions/CreateTenderDraftButton";

const VALIDATE_MESSAGES = {
  required: "${label} оруулна уу!",
};

const SCROLL_CONFIG = {
  behavior: "smooth",
  block: "start",
  focus: true,
};

export function TenderFormPage({
  form: externalForm,
  formName,
  title,
  initialValues,
  submitLabel,
  loading,
  onSubmit,
  renderSubmit,
}) {
  const [internalForm] = Form.useForm();
  const form = externalForm || internalForm;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = useTenderFormSubmit(form, (payload) => {
    onSubmit(payload, form);
    setIsModalOpen(false);
  });

  const handleFinish = useCallback(() => {
    if (renderSubmit) {
      return;
    }
    setIsModalOpen(true);
  }, [renderSubmit]);

  return (
    <Form
      name={formName}
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      initialValues={initialValues}
      validateMessages={VALIDATE_MESSAGES}
      scrollToFirstError={SCROLL_CONFIG}
    >
      <Container className="flex items-center gap-3 border-b py-2">
        <TenderFormTitle />
      </Container>

      <Container>
        <TenderForm />
      </Container>

      <div className="sticky top-0 z-10 flex w-full border-t bg-white">
        <Container className="flex w-full items-center justify-between py-3">
          <CreateTenderDraftButton form={form} />

          {renderSubmit ? (
            renderSubmit(form)
          ) : (
            <div className="flex items-center gap-3">
              <SubmitTender
                open={isModalOpen}
                setOpen={setIsModalOpen}
                label={submitLabel}
                loading={loading}
                onOk={handleSubmit}
              />
            </div>
          )}
        </Container>
      </div>
    </Form>
  );
}
