import { useCallback } from "react";

import { buildTenderPayload } from "../components/form";

export function useTenderFormSubmit(form, submitFn) {
  const handleSubmit = useCallback(() => {
    const formValues = form.getFieldsValue();
    const payload = buildTenderPayload(formValues);
    submitFn(payload);
  }, [form, submitFn]);

  return handleSubmit;
}

export function useTenderFormSubmitRaw(form, submitFn) {
  const handleSubmit = useCallback(() => {
    const formValues = form.getFieldsValue();
    const payload = buildTenderPayload(formValues);
    submitFn(payload, formValues);
  }, [form, submitFn]);

  return handleSubmit;
}

export const VALIDATE_MESSAGES = {
  required: "${label} оруулна уу!",
};

export const SCROLL_CONFIG = {
  behavior: "smooth",
  block: "start",
  focus: true,
};
