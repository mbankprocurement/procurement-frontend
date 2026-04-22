import { useNavigate, useParams } from "react-router-dom";
import { useMemo } from "react";

import { Loading } from "@common/components";
import { useTenderCreate } from "@/modules/tenders/hooks/create/useTenderCreate";
import { useTenderDraft } from "@/modules/tenders/hooks/create/useTenderDraft";
import { transformToInitialValues } from "../components/form";
import { TenderFormPage } from "../base/TenderFormPage";
import { toast } from "sonner";

function CreateTenderFromDraft() {
  const navigate = useNavigate();
  const { draftId } = useParams();

  const {
    tenderDraft,
    loading: draftLoading,
    error: draftError,
  } = useTenderDraft(draftId);

  const { createTender, loading: createLoading } = useTenderCreate();

  const initialValues = useMemo(() => {
    if (!tenderDraft?.tenderData) return {};
    return transformToInitialValues(tenderDraft.tenderData);
  }, [tenderDraft]);

  const handleSubmit = (payload) => {
    createTender({
      variables: { input: payload },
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

  if (draftLoading) {
    return <Loading />;
  }

  if (draftError) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold">Алдаа гарлаа</h2>
          <p>{draftError.message}</p>
        </div>
      </div>
    );
  }

  if (!draftId) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-semibold">Алдаа</h2>
          <p>Ноорогийн ID олдсонгүй</p>
        </div>
      </div>
    );
  }

  return (
    <TenderFormPage
      formName="createTenderFromDraft"
      title="Зар үүсгэх (нооргоос)"
      initialValues={initialValues}
      submitLabel="Нийтлэх"
      loading={createLoading}
      onSubmit={handleSubmit}
    />
  );
}

export { CreateTenderFromDraft as Component };
