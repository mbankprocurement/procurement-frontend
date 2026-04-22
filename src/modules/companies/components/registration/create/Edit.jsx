import { Button, Form, message } from "antd";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { mutations } from "../../../graphql";

import { generateInitialValues } from "../../../utils";
import { mapFormValuesToSubmit } from "../../../utils";
import { ConfirmModal } from "../components/ConfirmModal";
import { useNavigate } from "react-router-dom";

import CompanyEdit from "./company/CompanyEdit";
import PersonEdit from "./person/PersonEdit";

import { v4 as uuidv4 } from "uuid";
import { useEffect } from "react";
import { useAppContext } from "@/app/providers/AppProvider";

export default function CreateInfo({ data }) {
  useEffect(() => {
    if (data.currentSupplier.qualificationInfo !== "empty") {
      navigate("/my-info");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const { currentUser } = useAppContext();

  const initialValues = generateInitialValues(
    data.currentSupplier,
    currentUser,
  );

  const [formData, setFormData] = useState(initialValues);

  const [infos, setInfos] = useState(() => {
    const responsibleOfficersWithKeys =
      formData.contactInfo?.responsibleOfficersInfo?.map((info) => ({
        ...info,
        key: uuidv4(),
      })) || [];

    return [
      {
        ...formData.contactInfo?.ceoInfo,
        role: "Гүйцэтгэх захирал",
        key: uuidv4(),
      },
      ...responsibleOfficersWithKeys,
    ];
  });

  const [updateCompanyInfo, { loading: updateLoading }] = useMutation(
    mutations.UPDATE_COMPANY_INFO,
  );

  const [sendToBuyer] = useMutation(mutations.companiesSendRegistrationInfo, {
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.companiesSendRegistrationInfo)),
  });

  const [basicInfoForm] = Form.useForm();
  const [activityInfoForm] = Form.useForm();
  const [documentsInfoForm] = Form.useForm();

  const forms = [basicInfoForm, documentsInfoForm];

  if (!data.currentSupplier.isSoleTrader) {
    forms.push(activityInfoForm);
  }

  const handleUpdate = () => {
    updateCompanyInfo({
      variables: mapFormValuesToSubmit(formData),
      onCompleted: async () => {
        message.success("Мэдээлэл амжилттай илгээгдлээ.");
        setOpen(false);
        navigate("/my-info/edit/success");
        await sendToBuyer();
      },
      onError: (error) => {
        message.error(error.message);
        setOpen(false);
      },
    });
  };

  const onFormFinish = (formName, { values: updates }) => {
    setFormData((prev) => {
      const updatedState = { ...prev };
      for (const section in updates) {
        if (updatedState[section]) {
          updatedState[section] = {
            ...updatedState[section],
            ...updates[section],
          };
        }
      }

      return updatedState;
    });

    if (initialValues.isSoleTrader && formName === "activityInfo") {
      return showModal();
    }

    if (formName === "activityInfoForm") {
      return showModal();
    }
  };

  const modalProps = {
    open,
    onOk: handleUpdate,
    onCancel: () => setOpen(false),
    confirmLoading: updateLoading,
    subTitle: "Мэдээлэл илгээх",
    subBody: "Та мэдээллээ илгээх үү?",
  };

  const showModal = () => {
    setOpen(true);
  };

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };
  return (
    <Form.Provider onFormFinish={onFormFinish}>
      <ConfirmModal {...modalProps} />
      <div className="relative grid min-h-[calc(100vh-64px)] grid-rows-[1fr_auto]">
        {initialValues.isSoleTrader ? (
          <PersonEdit step={step} data={initialValues} forms={forms} />
        ) : (
          <CompanyEdit
            step={step}
            data={initialValues}
            forms={forms}
            infos={infos}
            setInfos={setInfos}
          />
        )}

        <FormNavigation
          step={step}
          onNext={handleNext}
          onPrev={handlePrev}
          forms={forms}
        />
      </div>
    </Form.Provider>
  );
}

function FormNavigation({ step, onNext, onPrev, forms }) {
  const isFirstStep = step === 0;
  const isLastStep = step === forms.length - 1;
  const currentForm = forms[step];

  return (
    <footer className="sticky bottom-0 z-10 w-full border-[0.5px] border-[#E8E8E8] bg-white px-[50px] py-3">
      <div className="flex justify-end gap-2.5">
        {!isFirstStep && (
          <StepButton
            direction="down"
            handleDirection={onPrev}
            type="default"
          />
        )}
        {isLastStep ? (
          <StepButton direction="finish" form={currentForm} />
        ) : (
          <StepButton
            direction="up"
            handleDirection={onNext}
            form={currentForm}
          />
        )}
      </div>
    </footer>
  );
}

function StepButton({ direction, handleDirection, type, form }) {
  const labelOptions = {
    up: "Үргэлжлүүлэх",
    down: "Буцах",
    finish: "Илгээх",
  };

  const handleClick = async () => {
    if (form) {
      try {
        await form.validateFields();
        form.submit();
        if (handleDirection) {
          handleDirection();
        }
      } catch (error) {
        message.error("Амжилтгүй");

        const errorFields = form.getFieldsError();
        const firstErrorField = errorFields.find(
          (field) => field.errors.length > 0,
        );

        if (firstErrorField) {
          form.scrollToField(firstErrorField.name, {
            behavior: "smooth",
            block: "center",
            inline: "nearest",
          });
        }
      }
    } else if (handleDirection) {
      handleDirection();
    }
  };
  const label = labelOptions[direction];

  return (
    <Button
      type={type || "primary"}
      onClick={handleClick}
      className="disabled:text-[#11111140]"
    >
      {label}
    </Button>
  );
}
