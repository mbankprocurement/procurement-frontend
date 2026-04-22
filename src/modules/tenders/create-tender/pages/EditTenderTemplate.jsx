import * as React from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

import { useTenderTemplate } from "../../publish-tender/hooks";
import {
  buildTenderPayload,
  transformToInitialValues,
} from "../components/form";
import { TenderFormPage } from "../base/TenderFormPage";
import { TemplateSaveDialog } from "../base/TemplateSaveDialog";
import { Button } from "@/components/ui/button";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { useEditTenderTemplate } from "../../hooks/create/useEditTenderTemplate";
import { useNavigate } from "react-router-dom";

function EditTenderTemplate() {
  const { templateId } = useParams();
  const navigate = useNavigate();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [pendingFormValues, setPendingFormValues] = React.useState(null);

  const { editTenderTemplate, loading: editLoading } = useEditTenderTemplate();

  const handleSubmit = React.useCallback((form) => {
    const rawValues = form.getFieldsValue();
    const payload = buildTenderPayload(rawValues);
    setPendingFormValues({ tenderData: payload, rawValues });
    setDialogOpen(true);
  }, []);

  const handleTemplateSave = React.useCallback(async (templateInput) => {
    await editTenderTemplate({
      variables: { input: templateInput, templateId },
    });
    toast.success("Загвар амжилттай хадгаллаа", {
      position: "bottom-center",
    });
    setDialogOpen(false);
    setPendingFormValues(null);
    navigate("/tenders/publish?tab=template");
  }, []);

  const {
    tenderTemplate,
    loading,
    error: templateError,
  } = useTenderTemplate(templateId);

  const initialValues = React.useMemo(() => {
    if (!tenderTemplate) return {};
    return transformToInitialValues(tenderTemplate?.tenderData);
  }, [tenderTemplate]);

  const templateDialogDefaults = React.useMemo(() => {
    if (!tenderTemplate) return {};
    return {
      templateName: tenderTemplate.templateName,
      templateType: tenderTemplate.templateType,
      category: tenderTemplate.category,
    };
  }, [tenderTemplate]);

  if (loading) {
    return <Skeleton />;
  }

  if (templateError) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold">Алдаа гарлаа</h2>
          <p>{templateError.message}</p>
        </div>
      </div>
    );
  }

  if (!templateId) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold">Алдаа</h2>
          <p>Загварын ID олдсонгүй</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <TenderFormPage
        formName="createTenderTemplate"
        title="Загвар засах"
        initialValues={initialValues}
        submitLabel="Хадгалах"
        loading={editLoading}
        renderSubmit={(form) => (
          <Button
            type="primary"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit(form);
            }}
          >
            <PaperPlaneTiltIcon />
            Хадгалах
          </Button>
        )}
      />

      <TemplateSaveDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        formValues={pendingFormValues}
        onSuccess={handleTemplateSave}
        loading={editLoading}
        defaultValues={templateDialogDefaults}
      />
    </>
  );
}

export { EditTenderTemplate as Component };
