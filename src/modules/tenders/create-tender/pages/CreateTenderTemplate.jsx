import { useCallback, useState } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

import { tendersCommonInitialValues } from "@/modules/tenders/consts";
import { FIELD_KEYS } from "../constants";
import { Send as SendIcon } from "@assets/icons";
import {
  TemplateSaveDialog,
  useCreateTenderTemplate,
} from "../base/TemplateSaveDialog";
import { TenderFormPage } from "../base/TenderFormPage";
import { buildTenderPayload } from "../components/form";
import { toast } from "sonner";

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

function CreateTenderTemplate() {
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingFormValues, setPendingFormValues] = useState(null);
  const { createTenderTemplate, loading } = useCreateTenderTemplate();

  const handleSubmit = useCallback((form) => {
    const rawValues = form.getFieldsValue();
    const payload = buildTenderPayload(rawValues);
    setPendingFormValues({ tenderData: payload, rawValues });
    setDialogOpen(true);
  }, []);

  const handleTemplateSave = useCallback(
    async (templateInput) => {
      await createTenderTemplate({
        variables: { input: templateInput },
      });
      toast.success("Загвар амжилттай хадгаллаа");
      setDialogOpen(false);
      setPendingFormValues(null);
      navigate("/tenders/publish?tab=template");
    },
    [createTenderTemplate, navigate],
  );

  return (
    <>
      <TenderFormPage
        formName="createTenderTemplate"
        title="Загвар үүсгэх"
        initialValues={FORM_INITIAL_VALUES}
        submitLabel="Хадгалах"
        loading={loading}
        renderSubmit={(form) => (
          <Button
            type="primary"
            icon={<SendIcon className="flex h-4 w-4 items-center" />}
            onClick={() => handleSubmit(form)}
          >
            Хадгалах
          </Button>
        )}
      />

      <TemplateSaveDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        formValues={pendingFormValues}
        onSuccess={handleTemplateSave}
        loading={loading}
      />
    </>
  );
}

export { CreateTenderTemplate as Component };
