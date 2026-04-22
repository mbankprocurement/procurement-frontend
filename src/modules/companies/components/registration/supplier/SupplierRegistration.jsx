import { Form, message } from "antd";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client";

import RegistrationHeader from "./RegistrationHeader";
import CompanyInfoViews from ".././views/companies/CompanyInfoViews";
import PersonInfoViews from ".././views/person/PersionInfoViews";

import SupplierBanner from "./banners";
import { mutations } from "../../../graphql";
import { mapFormValuesToSubmit } from "../../../utils";
import { ConfirmModal } from ".././components/ConfirmModal";
import { Container } from "@/components/ui/container";

export default function SupplierRegistration({ company }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (company.qualificationInfo === "empty") {
      navigate("/my-info/edit");
    }
  }, []);

  const [sendToBuyer] = useMutation(mutations.companiesSendRegistrationInfo, {
    update: (cache, payload) =>
      cache.evict(cache.identify(payload.data.companiesSendRegistrationInfo)),
  });

  const [isFormChanged, setIsFormChanged] = useState(false);
  const [formData, setFormData] = useState(company);
  const [updateCompanyInfo, { loading: updateLoading }] = useMutation(
    mutations.UPDATE_COMPANY_INFO,
  );
  const [open, setOpen] = useState(false);

  const handleUpdate = () => {
    updateCompanyInfo({
      variables: mapFormValuesToSubmit(formData),

      onCompleted: async () => {
        message.success("Мэдээлэл амжилттай илгээгдлээ.");
        setOpen(false);
        setIsFormChanged(false);
        await sendToBuyer();
      },
      onError: (error) => {
        message.error(error.message);
        setOpen(false);
      },
    });
  };

  const modalProps = {
    open,
    onOk: handleUpdate,
    onCancel: () => setOpen(false),
    confirmLoading: updateLoading,
    subTitle: "Мэдээлэл илгээх",
    subBody: "Та зассан мэдээллээ илгээхдээ итгэлтэй байна уу?",
  };

  const showModal = () => {
    setOpen(true);
  };

  const handleFormFinish = (_, { values: updates }) => {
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
    setIsFormChanged(true);
  };

  const formDisabled = !["confirmed", "rejected"].includes(
    company.qualificationInfo,
  );

  if (company.qualificationInfo === "empty") {
    return null;
  }

  return (
    <div className="relative">
      <Form.Provider onFormFinish={handleFormFinish}>
        <RegistrationHeader
          company={company}
          isAnyFormChanged={isFormChanged}
          showModal={showModal}
        />

        <Container className="my-6">
          <div className="mb-6">
            <SupplierBanner data={company} />
          </div>

          {company.isSoleTrader ? (
            <PersonInfoViews formData={formData} formDisabled={formDisabled} />
          ) : (
            <CompanyInfoViews formData={formData} formDisabled={formDisabled} />
          )}
        </Container>
      </Form.Provider>
      <ConfirmModal {...modalProps} />
    </div>
  );
}
