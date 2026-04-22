import { Card, Skeleton } from "antd";
import { BriefCase } from "../../../../../../assets/icons";
import ActivityInfoForm from "../../forms/companies/ActivityInfoForm";
import { useQuery } from "@apollo/client";
import { ACTIVE_CATEGORIES } from "../../../../../system/graphql/queries";

export default function EditActivityInfo({ initialValues, form }) {
  const { data: categoriesQuery, loading } = useQuery(ACTIVE_CATEGORIES);

  if (loading) {
    return <Skeleton />;
  }

  const categories = categoriesQuery?.activeCategories || [];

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
    <Card title={<CardTitle />}>
      <ActivityInfoForm
        formData={initialValues}
        categoriesOptions={categoriesOptions}
        form={form}
      />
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
        Үйл ажиллагааны мэдээлэл
      </div>
    </div>
  );
}
