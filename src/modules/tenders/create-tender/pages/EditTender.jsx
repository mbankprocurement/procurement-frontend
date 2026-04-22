import { useNavigate, useParams } from "react-router-dom";
import { App } from "antd";
import { useMemo } from "react";

import { Loading } from "@common/components";
import { useTenderDetail } from "@/modules/tenders/hooks/detail/useTenderDetail";
import { useEditTender } from "@/modules/tenders/hooks/create/useTenderCreate";
import { transformToInitialValues } from "../components/form";
import { TenderFormPage } from "../base/TenderFormPage";

function EditTender() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { id: tenderId } = useParams();

  const { tenderDetail, loading, error } = useTenderDetail();
  const { editTender, loading: editLoading } = useEditTender();

  const initialValues = useMemo(() => {
    if (!tenderDetail) return {};
    const values = transformToInitialValues(tenderDetail);
    return { ...values, isEditing: true };
  }, [tenderDetail]);

  const handleSubmit = (payload) => {
    editTender({
      variables: { ...payload, tenderId },
      onCompleted() {
        message.success("Амжилттай");
        navigate(`/tenders/${tenderId}`);
      },
      onError(err) {
        console.error(err);
        message.error(err.message.replace("Error:", ""));
      },
    });
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="flex h-screen w-screen items-center justify-center text-red-500">
        {error.message}
      </div>
    );
  }

  return (
    <TenderFormPage
      formName="editTender"
      title="Зар засах"
      initialValues={initialValues}
      submitLabel="Батлах"
      loading={editLoading}
      onSubmit={handleSubmit}
    />
  );
}

export { EditTender as Component };
