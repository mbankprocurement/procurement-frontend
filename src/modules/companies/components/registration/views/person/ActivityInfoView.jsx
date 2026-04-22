import { Button, Card, Form, Skeleton, Cascader } from "antd";
import {
  BriefCase,
  Calendar,
  EditIconLinear,
} from "../../../../../../assets/icons";
import { useQuery } from "@apollo/client";
import { SELECTED_CATEGORIES } from "../../../../../system/graphql/queries";
import FormModal from "../../components/FormModal";
import { useState } from "react";
import ActivityInfoForm from "../../forms/person/ActivityForm";

import { formattedYearMonth } from "../../../../../common/utils";
import { ShowField } from "../../components/ShowField";
import { CustomFormItem } from "../../components/CustomFormItem";
import { CountBadge } from "../../../../../common/components";

export function ActivityInfoView({ data, formDisabled, hideForm }) {
  const { data: selectedCategoriesQuery, loading: loading } = useQuery(
    SELECTED_CATEGORIES,
    {
      variables: {
        selectedIds: data.activityInfo?.activityCodes || [],
      },
    },
  );

  if (loading) {
    return <Skeleton />;
  }

  const categories = selectedCategoriesQuery?.selectedCategories || [];

  const categoriesOptions = categories?.map(({ code, name, _id, children }) => {
    const childrens = children?.map((child) => {
      const childLabel = `${child.code} - ${child.name}`;
      return {
        label: childLabel,
        value: child._id,
        key: child._id,
      };
    });
    return {
      label: `${code}-${name}`,
      value: _id,
      key: _id,
      children: childrens,
    };
  });

  return (
    <Card
      title={<CardTitle />}
      extra={!hideForm && <CardExtra data={data} formDisabled={formDisabled} />}
    >
      <CardBody data={data} categoriesOptions={categoriesOptions} />
    </Card>
  );
}

function CardTitle() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#E6EFFD] p-[6px]">
        <BriefCase className="h-5 w-5" />
      </div>
      <div className="max-w-[200px] text-sm font-bold">
        Үйл ажиллагааны ангилал
      </div>
    </div>
  );
}

function CardBody({ data, categoriesOptions }) {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <ShowField
        value={data.activityInfo?.activityCodes}
        render={() => (
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <label className="leading-5.5 text-sm text-[#11111199]">
                Ангилал
              </label>
              <CountBadge count={data.activityInfo?.activityCodes.length} />
            </div>
            <Cascader
              style={{
                width: "100%",
              }}
              options={categoriesOptions}
              multiple
              maxTagCount="responsive"
              showCheckedStrategy={Cascader.SHOW_CHILD}
              value={data.activityInfo.activityCodes}
              onChange={() => null}
              allowClear={false}
            />
          </div>
        )}
      />

      <div className="flex gap-2">
        <ShowField
          value={data.activityInfo?.isSubscribedToAll}
          render={() => (
            <CustomFormItem
              label="Имэйлээр авах мэдээлэл"
              value={data.activityInfo?.isSubscribedToAll}
              getValueProps={(value) =>
                value
                  ? "Бүх зарын мэдээллийг авах"
                  : "Зөвхөн сонгосон ангиллын мэдээллийг авах"
              }
            />
          )}
          ignoreChecks={true}
        />

        <ShowField
          value={data.activityInfo?.activityDate}
          render={() => (
            <CustomFormItem
              label="Үйл ажиллагаа эхэлсэн он"
              value={formattedYearMonth(data.activityInfo.activityDate)}
              suffix={<Calendar className="h-4 w-4 text-[#11111180]" />}
            />
          )}
        />
      </div>
      <div className="flex gap-2">
        <ShowField
          value={data.activityInfo?.activityDescription}
          render={() => (
            <CustomFormItem
              label="Үйл ажиллагааны тайлбар"
              value={data.activityInfo.activityDescription}
            />
          )}
        />
      </div>
    </div>
  );
}

function CardExtra({ data, selectedCategories, formDisabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const onCancel = () => {
    setIsOpen(false);
  };

  const onOk = () => {
    setIsOpen(false);
  };

  const modalTitle = "Үйл ажиллагааны ангилал засах";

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
        <ActivityInfoForm
          formData={data}
          form={form}
          selectedCategories={selectedCategories}
        />
      </FormModal>
    </>
  );
}
