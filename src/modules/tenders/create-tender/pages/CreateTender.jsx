import { useNavigate } from "react-router-dom";
import { App } from "antd";

import { tendersCommonInitialValues } from "@/modules/tenders/consts";
import { useTenderCreate } from "@/modules/tenders/hooks/create/useTenderCreate";
import { FIELD_KEYS } from "../constants";
import { TenderFormPage } from "../base/TenderFormPage";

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

function CreateTender() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { createTender, loading } = useTenderCreate();

  const handleSubmit = (payload) => {
    createTender({
      variables: { input: payload },
      onCompleted() {
        message.success("Амжилттай");
        navigate("/tenders?status=create");
      },
      onError() {
        message.error("Алдаа гарлаа.");
      },
    });
  };

  return (
    <TenderFormPage
      formName="createTender"
      title="Шинэ зар нийтлэх"
      initialValues={FORM_INITIAL_VALUES}
      submitLabel="Нийтлэх"
      loading={loading}
      onSubmit={handleSubmit}
    />
  );
}

export { CreateTender as Component };
