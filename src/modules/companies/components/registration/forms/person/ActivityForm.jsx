import { DatePicker } from "antd";
import { Input } from "antd";
import { Cascader, Form, Select } from "antd";
import dayjs from "dayjs";
import { Calendar } from "../../../../../../assets/icons";
import { Loading } from "../../../../../common/components";
import { useQuery } from "@apollo/client";
import { ACTIVE_CATEGORIES } from "../../../../../system/graphql/queries";

export default function ActivityInfoForm({ formData, form }) {
  const commonRules = [
    {
      required: true,
    },
  ];

  const { data: categoriesQuery, loading } = useQuery(ACTIVE_CATEGORIES);

  if (loading) {
    return <Loading />;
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
    <Form
      validateMessages={{
        required: "${label} оруулна уу!",
      }}
      layout="vertical"
      initialValues={formData}
      form={form}
      name="activityInfoForm"
    >
      <Form.Item
        rules={commonRules}
        label="Ангилал"
        name={["activityInfo", "activityCodes"]}
      >
        <Cascader
          style={{
            width: "100%",
          }}
          options={categoriesOptions}
          multiple
          maxTagCount="responsive"
          showCheckedStrategy={Cascader.SHOW_CHILD}
        />
      </Form.Item>
      <div className="flex gap-x-4">
        <Form.Item
          label="Имэйлээр авах мэдээлэл"
          name={["activityInfo", "isSubscribedToAll"]}
          rules={commonRules}
        >
          <Select
            options={[
              {
                label: "Бүх зарын мэдээллийг авах",
                value: true,
              },
              {
                label: "Зөвхөн сонгосон ангиллын мэдээллийг авах",
                value: false,
              },
            ]}
          />
        </Form.Item>
        <Form.Item
          label="Үйл ажиллагаа эхэлсэн он, сар"
          name={["activityInfo", "activityDate"]}
          getValueProps={(value) => ({ value: dayjs(value) })}
          rules={commonRules}
        >
          <DatePicker
            picker="month"
            format="YYYY-MM"
            placeholder="Он, сар сонгоно уу"
            suffixIcon={<Calendar className="h-4 w-4 text-[#000000]" />}
            disabledDate={(current) => {
              // Disable future dates
              return current && current > dayjs().endOf("month");
            }}
          />
        </Form.Item>
      </div>
      <Form.Item
        label="Үйл ажиллагааны тайлбар"
        name={["activityInfo", "activityDescription"]}
        rules={commonRules}
      >
        <Input />
      </Form.Item>
    </Form>
  );
}
