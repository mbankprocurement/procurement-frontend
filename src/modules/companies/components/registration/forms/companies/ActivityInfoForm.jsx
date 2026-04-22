import { Loading } from "../../../../../common/components";
import useActiveCategories from "../../../../hooks/useActiveCategories";
import { mapCategories } from "../../../../utils";
import CustomForm from "../../components/Form";
import { commonRequiredRules } from "../../components/FormRules";

export default function ActivityInfoForm({ formData, form }) {
  const { categories, loading } = useActiveCategories();

  if (loading) {
    return <Loading />;
  }
  const mappedCategories = mapCategories(categories);

  const options = [
    {
      label: "Бүх зарын мэдээллийг авах",
      value: true,
    },
    {
      label: "Зөвхөн сонгосон ангиллын мэдээллийг авах",
      value: false,
    },
  ];

  const fields = [
    {
      name: ["activityInfo", "activityCodes"],
      label: "Ангилал",
      type: "cascader",
      rules: [commonRequiredRules],
      className: "col-span-12",
      options: mappedCategories,
    },
    {
      name: ["activityInfo", "isSubscribedToAll"],
      label: "Имэйлээр авах ",
      type: "select",
      rules: [commonRequiredRules],
      className: "col-span-12",
      options,
    },
  ];

  return (
    <CustomForm
      formData={formData}
      form={form}
      name="activityInfoForm"
      fields={fields}
    />
  );
}
