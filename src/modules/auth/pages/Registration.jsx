import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button, Form } from "antd";

import { ArrowLeft } from "../../../assets/icons";
import Carousel from "../components/Carousel";
import { CustomSegmented } from "../components/Segmented";
import { CompanyForm, PersonForm } from "../components/RegistrationForms";
import ConfirmationModal from "../components/ConfirmationModal";

function RegistrationPage() {
  return (
    <main className="flex bg-white">
      <Carousel />
      <div className="flex flex-1 flex-col px-10 pt-20 pb-8 2xl:px-20">
        <div className="flex gap-6">
          <Link to="/login">
            <span className="flex items-center rounded-lg bg-[#F2F2F2] p-1.5">
              <ArrowLeft className="h-5 w-5" />
            </span>
          </Link>

          <span className="text-xl font-semibold text-[#2A2A2A]">
            Бүртгүүлэх
          </span>
        </div>
        <div className="mt-20">
          <RegistrationForm />
        </div>
      </div>
    </main>
  );
}

const RegistrationForm = () => {
  const [segmentValue, setSegmentValue] = useState(0);
  const [form] = Form.useForm();

  const [modalOpen, setModalOpen] = useState(false);

  const handleSegmentChange = useCallback(
    (value) => {
      setSegmentValue(value);
    },
    [setSegmentValue],
  );

  const [clientReady, setClientReady] = useState(false);

  useEffect(() => {
    setClientReady(true);
    form.resetFields();
  }, [form, segmentValue]);

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  return (
    <div className="flex flex-col gap-6">
      <CustomSegmented
        segmentValue={segmentValue}
        handleSegmentChange={handleSegmentChange}
      />
      <Form
        layout="vertical"
        autoComplete="off"
        form={form}
        onFinish={toggleModal}
      >
        {segmentValue === 0 ? (
          <CompanyForm form={form} />
        ) : (
          <PersonForm form={form} />
        )}

        <div className="mt-6">
          <Form.Item noStyle shouldUpdate>
            {() => (
              <Button
                type="primary"
                block
                htmlType="submit"
                disabled={
                  !clientReady ||
                  !!form.getFieldsError().filter(({ errors }) => errors.length)
                    .length ||
                  !form.getFieldValue("unchangedRegNum") ||
                  !form.getFieldValue("isNameFound") ||
                  !form.getFieldValue("email")
                }
              >
                Бүртгүүлэх
              </Button>
            )}
          </Form.Item>
        </div>
        <ConfirmationModal
          open={modalOpen}
          toggleModal={toggleModal}
          form={form}
        />
      </Form>
      <div className="text-center text-sm tracking-[0%]">
        <span className="text-[#838383]">Та бүртгэлтэй юу? </span>
        <Link to="/login" className="text-secondary-blue no-underline">
          Нэвтрэх
        </Link>
      </div>
    </div>
  );
};

export { RegistrationPage as Component };
