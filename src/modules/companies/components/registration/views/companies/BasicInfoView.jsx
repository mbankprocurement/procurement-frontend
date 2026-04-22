import { useState, useContext } from "react";
import { Card, Button, Form, message } from "antd";
import { EditIconLinear, UserIcon } from "../../../../../../assets/icons";
import { CopyClipboard } from "../../../../../common/components";
import {
  commonaltyMapObject,
  aimagMapObject,
  districtMapObject,
} from "../../constants";
import BasicInfoForm from "../../forms/companies/BasicInfoForm";
import FormModal from "../../components/FormModal";
import { ShowField } from "../../components/ShowField";
import { CustomFormItem } from "../../components/CustomFormItem";
import { RedoOutlined } from "@ant-design/icons";

import { useMutation } from "@apollo/client";
import { mutations } from "../../../../graphql";
import { useAppContext } from "@/app/providers/AppProvider";

export function BasicInfoView({ formData, formDisabled, hideForm, oldData }) {
  return (
    <Card
      title={<CardTitle data={formData} oldData={oldData} />}
      extra={
        !hideForm && <CardExtra data={formData} formDisabled={formDisabled} />
      }
      className="w-full"
    >
      <CardBody className="w-full" data={formData} />
    </Card>
  );
}

function CardTitle({ data, oldData }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <UserIcon className="h-5 w-5 text-secondary-blue" />
      </div>
      <div className="text-sm font-bold text-[#2A2A2A]">Үндсэн мэдээлэл</div>
      <div className="ml-auto">
        {!oldData && <VatPayerRefreshButton companyId={data._id} />}
      </div>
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

  const modalTitle = "Үндсэн мэдээлэл засах";

  const [form] = Form.useForm();
  return (
    <>
      <Button
        icon={<EditIconLinear className="h-5 w-5 " />}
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
        <BasicInfoForm formData={data} form={form} />
      </FormModal>
    </>
  );
}

function CardBody({ data = {} }) {
  const { basicInfo, contactInfo } = data;
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
      <ShowField
        value={basicInfo?.registrationNumber}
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
        value={basicInfo?.mnName}
        render={() => (
          <CustomFormItem
            label="Хуулийн этгээдийн нэр"
            value={basicInfo.mnName}
            disabled={true}
            suffix={
              <CopyClipboard
                text={basicInfo.mnName}
                tooltipCopy="Хуулах"
                tooltipCopied="Хуулсан"
              />
            }
          />
        )}
      />
      <ShowField
        value={typeof basicInfo?.isVatPayer !== "undefined"}
        render={() => (
          <CustomFormItem
            label="НӨАТ төлөгч"
            value={basicInfo.isVatPayer}
            getValueProps={(value) => (value ? "Тийм" : "Үгүй")}
            disabled={true}
          />
        )}
      />
      <ShowField
        value={basicInfo?.enName}
        render={() => (
          <CustomFormItem
            label="Хуулийн этгээдийн нэр (Англи)"
            value={basicInfo.enName}
          />
        )}
      />
      <ShowField
        value={basicInfo?.commonaltyKind}
        render={() => (
          <CustomFormItem
            label="Хуулийн этгээдийн хэлбэр"
            value={basicInfo.commonaltyKind}
            getValueProps={(value) => value && commonaltyMapObject[value]}
          />
        )}
      />
      <ShowField
        value={basicInfo?.totalNumberOfEmployees}
        render={() => (
          <CustomFormItem
            label="Үндсэн ажилтны тоо"
            value={basicInfo.totalNumberOfEmployees}
            getValueProps={(value) =>
              `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
          />
        )}
      />
      <div className="lg:col-span-2 xl:col-span-3">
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

function VatPayerRefreshButton({ companyId }) {
  const { currentUser } = useAppContext();
  const [refreshMutation, { loading }] = useMutation(
    mutations.REFRESH_COMPANY_INFO,
    {
      variables: {
        companyId,
      },
      onCompleted: () => message.success("Амжилттай"),
      onError: () => message.error("Алдаа гарлаа!"),
      update: (cache, payload) => {
        cache.evict(cache.identify(payload.data.refreshCompanyInfo));
      },
    },
  );

  function refresh() {
    refreshMutation();
  }
  if (currentUser.role !== "superadmin") {
    return null;
  }

  return (
    <Button
      type="primary"
      icon={<RedoOutlined />}
      onClick={refresh}
      loading={loading}
    >
      Шалгах
    </Button>
  );
}
