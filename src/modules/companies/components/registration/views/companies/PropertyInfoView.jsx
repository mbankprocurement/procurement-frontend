import { Card, Form, Button } from "antd";
import { useState } from "react";

import { UserShield, EditIconLinear } from "../../../../../../assets/icons";
import { otherInfoMap } from "../../constants";
import PropertyInfoForm from "../../forms/companies/PropertyInfoForm";
import FormModal from "../../components/FormModal";
import { ShowField } from "../../components/ShowField";
import { CountBadge } from "../../../../../common/components";

export function PropertyInfoView({ formData, formDisabled, hideForm }) {
  return (
    <Card
      title={<CardTitle />}
      extra={
        !hideForm && <CardExtra data={formData} formDisabled={formDisabled} />
      }
    >
      <CardBody data={formData} />
    </Card>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <UserShield className="h-5 w-5" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Өмчлөлийн хэлбэр</div>
    </div>
  );
}

function CardExtra({ data, formDisabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const onCancel = () => {
    setIsOpen(false);
  };

  const onOk = () => {
    setIsOpen(false);
  };

  const modalTitle = "Өмчлөлийн хэлбэр засах";

  const [form] = Form.useForm();
  return (
    <>
      <Button
        icon={<EditIconLinear className="h-5 w-5 hover:text-secondary-blue" />}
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
        data={data}
        form={form}
        modalTitle={modalTitle}
      >
        <PropertyInfoForm formData={data} form={form} />
      </FormModal>
    </>
  );
}

function CardBody({ data }) {
  return (
    <div className="flex flex-1">
      <div className="flex w-full flex-col gap-4">
        <ShowField
          value={data.basicInfo?.shareholders}
          render={() => (
            <div className="flex flex-col gap-y-2">
              <div className="flex gap-2">
                <label className="leading-5.5 text-sm text-[#111111E5]">
                  Эцсийн өмчлөгч (33%-с дээш)
                </label>
                <CountBadge count={data.basicInfo?.shareholders?.length} />
              </div>
              <div className="rounded-md border border-[#E8E8E8]">
                <div className="flex flex-wrap gap-1 p-1">
                  {data.basicInfo.shareholders.map((info, index) => (
                    <span
                      key={index}
                      className="text-nowrap rounded-md bg-[#F2F2F2] px-1 py-0.5 text-xs text-[#202020]"
                    >
                      {info.ultimateOwnerSurname} {info.ultimateOwnerName}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        />

        <ShowField
          value={typeof data.basicInfo?.otherInfo !== "undefined"}
          render={() => (
            <div className="flex flex-col gap-y-2">
              <div className="flex gap-2">
                <label className="leading-5.5 text-sm text-[#111111E5]">
                  Бусад
                </label>
                <CountBadge count={data.basicInfo?.otherInfo?.length} />
              </div>
              <div className="rounded-md border border-[#E8E8E8]">
                <div className="flex flex-wrap gap-1 p-1">
                  {data.basicInfo.otherInfo.map((info, index) => (
                    <span
                      key={index}
                      className="text-nowrap rounded-md bg-[#F2F2F2] px-1 py-0.5 text-xs
                      text-[#202020]"
                    >
                      {otherInfoMap[info].title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
