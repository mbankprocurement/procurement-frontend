import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useTenderTemplate } from "../../publish-tender/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { transformToInitialValues } from "../components/form";
import { TenderFormPage } from "../base/TenderFormPage";
import { useTenderCreate } from "../../hooks/create/useTenderCreate";

function CreateTenderFromTemplate() {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const {
    tenderTemplate,
    loading,
    error: templateError,
  } = useTenderTemplate(templateId);

  const { createTender, loading: createLoading } = useTenderCreate();

  const initialValues = React.useMemo(() => {
    if (!tenderTemplate) return {};
    return transformToInitialValues(tenderTemplate?.tenderData);
  }, [tenderTemplate]);

  const handleSubmit = (payload) => {
    createTender({
      variables: { input: payload, templateId },
      onCompleted: (data) => {
        const newTenderId = data?.tenderCreate?._id;

        if (!newTenderId) {
          toast.error("Зар үүсгэхэд алдаа гарлаа");
          return;
        }

        toast.success("Зар амжилттай үүсгэгдлээ", {
          position: "bottom-center",
        });
        navigate(`/tenders/${newTenderId}`);
      },
      onError: (err) => {
        console.error("Create tender error:", err);
        toast.error(err.message?.replace("Error:", "") || "Алдаа гарлаа", {
          position: "bottom-center",
        });
      },
    });
  };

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
    <TenderFormPage
      formName="createTenderFromTemplate"
      title="Зар үүсгэх"
      initialValues={initialValues}
      submitLabel="Нийтлэх"
      loading={createLoading}
      onSubmit={handleSubmit}
    />
  );
}

export { CreateTenderFromTemplate as Component };
