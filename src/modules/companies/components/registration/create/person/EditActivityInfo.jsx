import { Card, Form, Input, Cascader, Select, Button } from "antd";
import { BriefCase, Calendar, Upload } from "../../../../../../assets/icons";
import { useQuery } from "@apollo/client";
import { ACTIVE_CATEGORIES } from "../../../../../system/graphql/queries";
import { Loading, Uploader2 } from "../../../../../common/components";
import dayjs from "dayjs";
import { DatePicker } from "antd";

export default function EditActivityInfo({ initialValues, form }) {
  const { data: categoriesQuery, loading } = useQuery(ACTIVE_CATEGORIES);

  const commonRules = [
    {
      required: true,
    },
  ];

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
    <Card title={<CardTitle />}>
      <Form
        validateMessages={{
          required: "${label} оруулна уу!",
        }}
        layout="vertical"
        initialValues={initialValues}
        name="activityInfo"
        form={form}
      >
        <Form.Item
          label="Ангилал"
          name={["activityInfo", "activityCodes"]}
          rules={commonRules}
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
            required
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
            required
            name={["activityInfo", "activityDate"]}
            getValueProps={(value) => ({
              value: value ? dayjs(value) : null,
            })}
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
          required
          name={["activityInfo", "activityDescription"]}
          rules={commonRules}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Танилцуулга">
          <Form.Item
            noStyle
            name={["activityInfo", "description"]}
            valuePropName="fileList"
          >
            <Uploader2 className="flex flex-col-reverse">
              <Button icon={<Upload className="h-4 w-4" />}>Upload</Button>
            </Uploader2>
          </Form.Item>
        </Form.Item>
      </Form>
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
