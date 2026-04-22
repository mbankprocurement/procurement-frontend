import { useState } from "react";
import { Card, Button, Form } from "antd";
import {
  Calendar,
  EditIconLinear,
  UserIcon,
} from "../../../../../../assets/icons";
import { CopyClipboard, ReadOnlyInput } from "../../../../../common/components";
import { aimagMapObject, districtMapObject } from "../../constants";

import BasicInfoForm from "../../forms/person/BasicForm";
import FormModal from "../../components/FormModal";
import { formattedDate } from "../../../../../common/utils";
import { ShowField } from "../../components/ShowField";
import { CustomFormItem } from "../../components/CustomFormItem";
import UpdateEmail from "../../components/UpdateEmail";
import { useAppContext } from "@/app/providers/AppProvider";

export function BasicInfoView({ formData, formDisabled, hideForm }) {
  return (
    <Card
      title={<CardTitle />}
      extra={
        !hideForm && (
          <CardExtra formData={formData} formDisabled={formDisabled} />
        )
      }
      className="w-full"
    >
      <CardBody data={formData} />
    </Card>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <UserIcon className="h-5 w-5 text-secondary-blue" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Үндсэн мэдээлэл</div>
    </div>
  );
}

function CardExtra({ formData, formDisabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const onCancel = () => {
    setIsOpen(false);
  };

  const onOk = () => {
    setIsOpen(false);
  };

  const modalTitle = "Үндсэн мэдээлэл";

  const [form] = Form.useForm();
  return (
    <>
      <Button
        icon={<EditIconLinear className="h-5 w-5" />}
        onClick={() => setIsOpen(true)}
        disabled={formDisabled}
        className="disabled:text-[#11111140]"
      >
        <span className="hidden sm:block">Засах</span>
      </Button>
      <FormModal
        open={isOpen}
        onCancel={onCancel}
        onOk={onOk}
        data={formData}
        form={form}
        modalTitle={modalTitle}
      >
        <BasicInfoForm formData={formData} form={form} />
      </FormModal>
    </>
  );
}

function CardBody({ data = {} }) {
  const { basicInfo = {}, contactInfo = {} } = data;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 lg:flex-row">
        <ShowField
          value={basicInfo.registrationNumber}
          render={() => (
            <CustomFormItem
              label="Регистрийн дугаар"
              value={basicInfo.registrationNumber}
              disabled={true}
              suffix={
                <CopyClipboard
                  text={basicInfo.registrationNumber}
                  tooltipCopy="Хуулах"
                  tooltipCopied="Хуулсан"
                />
              }
            />
          )}
        />

        <ShowField
          value={basicInfo.familyName}
          render={() => (
            <CustomFormItem label="Ургийн овог" value={basicInfo.familyName} />
          )}
        />

        <ShowField
          value={basicInfo.surname}
          render={() => (
            <CustomFormItem label="Овог" value={basicInfo.surname} />
          )}
        />
      </div>
      <div className="flex flex-col gap-4 lg:flex-row">
        <ShowField
          value={basicInfo.firstname}
          render={() => (
            <CustomFormItem
              label="Нэр"
              value={basicInfo.firstname}
              suffix={
                <CopyClipboard
                  text={basicInfo.registrationNumber}
                  tooltipCopy="Хуулах"
                  tooltipCopied="Хуулсан"
                />
              }
            />
          )}
        />

        <ShowField
          value={basicInfo.dateOfBirth}
          render={() => (
            <CustomFormItem
              label="Төрсөн огноо"
              value={formattedDate(basicInfo.dateOfBirth)}
              suffix={<Calendar className="h-4 w-4 text-[#11111180]" />}
              disabled={true}
            />
          )}
        />

        <ShowField
          value={basicInfo.gender}
          render={() => (
            <CustomFormItem
              label="Хүйс"
              value={basicInfo.gender}
              getValueProps={(value) =>
                value === "man" ? "Эрэгтэй" : "Эмэгтэй"
              }
            />
          )}
        />
      </div>
      <div className="max-w-6xl">
        <ShowField
          value={contactInfo?.phoneNumbers}
          render={() => (
            <ContactInfoView
              phoneNumbers={contactInfo.phoneNumbers}
              emails={contactInfo.emails}
              withDisability={basicInfo.soleTraderWithDisability}
            />
          )}
        />
      </div>
      <div>
        <ShowField
          value={contactInfo?.addressInfo}
          render={() => (
            <CustomFormItem
              label="Албан ёсны хаяг"
              value={contactInfo.addressInfo}
              getValueProps={(value) => {
                const city = aimagMapObject[value.city];
                const district =
                  districtMapObject[value.district] || value.district;
                return `${city}, ${district ? district + "," : ""} ${value.khoroo && value.khoroo + ","} ${value.apartment}`;
              }}
            />
          )}
        />
      </div>
    </div>
  );
}

const ContactInfoView = ({
  phoneNumbers = [],
  emails = [],
  withDisability,
}) => {
  const { currentUser } = useAppContext();
  const isSuperAdmin = currentUser.role === "superadmin";

  const [open, setOpen] = useState(false);

  const toggleModal = () => {
    setOpen(!open);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Phone Numbers */}
      {phoneNumbers?.map((phone, index) => (
        <div key={`email-${index}`} className="relative">
          <label className="mb-2 block text-sm text-gray-600">
            {`Утасны дугаар ${index !== 0 ? index + 1 : ""}`}
          </label>
          <div className="flex">
            <ReadOnlyInput value={phone} />
          </div>
        </div>
      ))}

      {/* Email Addresses */}
      {emails?.map((email, index) => (
        <div key={`email-${index}`} className="relative">
          <label className="mb-2 block text-sm text-gray-600">
            {`Имэйл хаяг ${index !== 0 ? index + 1 : ""}`}
          </label>
          <div className="flex">
            <ReadOnlyInput
              value={email}
              suffix={
                index === 0 &&
                isSuperAdmin && (
                  <EditIconLinear
                    onClick={toggleModal}
                    className="h-5 w-5 cursor-pointer  hover:text-[#11111180]"
                  />
                )
              }
            />
          </div>
        </div>
      ))}

      <CustomFormItem
        label="Хөгжлийн бэрхшээлтэй эсэх"
        value={withDisability}
        getValueProps={(value) => (value ? "Тийм" : "Үгүй")}
      />
      <UpdateEmail open={open} setOpen={setOpen} newEmail={emails?.[0]} />
    </div>
  );
};
