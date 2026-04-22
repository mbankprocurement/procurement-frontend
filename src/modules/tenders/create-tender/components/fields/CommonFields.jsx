import { Flex, Form, Col, Row, Cascader, Select, Input } from "antd";
import { memo, useMemo } from "react";

import { useCategoriesOptions } from "@/modules/tenders/hooks/create/useTenderCreate";
import {
  PROCUREMENT_METHODS,
  TENDER_ANNOUNCE_TYPE_OPTIONS,
} from "@/modules/tenders/consts";
import SelectInvitedSuppliers from "./SelectInvitedSuppliers";
import { CountBadge } from "@common/components";

const DEFAULT_TENDER_FILE = {
  name: "Ерөнхий нөхцөл.pdf",
  url: "440e940872c7f441320171e03Tender eronhii nuhtsul.pdf",
};

const DEFAULT_TENDER_DOC = {
  key: 1,
  name: "Тендер шалгаруулалтын ерөнхий нөхцөл",
  description: "",
  file: [DEFAULT_TENDER_FILE],
};

const SelectAnnounceType = ({ value, onChange }) => {
  const form = Form.useFormInstance();
  const procurementMethod = Form.useWatch("procurementMethod", form);

  const options = useMemo(() => {
    if (procurementMethod === "rfq")
      return [
        {
          value: "open",
          label: "Нээлттэй",
        },
      ];
    return TENDER_ANNOUNCE_TYPE_OPTIONS;
  }, [procurementMethod]);

  const handleChange = (selectedValue) => {
    onChange?.(selectedValue);
    form.setFieldsValue({ supplierIds: [] });
  };

  return <Select value={value} onChange={handleChange} options={options} />;
};

const SelectCategories = (props) => {
  const { options, loading, error } = useCategoriesOptions();

  if (error) return null;

  const filter = (inputValue, path) =>
    path.some(
      (option) =>
        option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1,
    );

  return (
    <Cascader
      {...props}
      style={{ width: "100%" }}
      options={options}
      showCheckedStrategy={Cascader.SHOW_CHILD}
      showSearch={{
        filter,
      }}
      loading={loading}
      multiple
      maxTagCount="responsive"
    />
  );
};

const InputNumber = ({ value, onChange, placeholder, ...props }) => {
  const formatNumber = (num) => {
    if (!num) return "";
    const numStr = num.toString().replace(/\D/g, "");
    return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleChange = (e) => {
    const inputValue = e.target.value;
    const rawValue = inputValue.replace(/,/g, "");

    if (rawValue === "" || /^\d+$/.test(rawValue)) {
      onChange?.(rawValue);
    }
  };

  return (
    <Input
      {...props}
      value={formatNumber(value)}
      onChange={handleChange}
      placeholder={placeholder}
    />
  );
};

const CommonFields = memo(() => {
  const form = Form.useFormInstance();
  const watchedValues = Form.useWatch([], form) || {};
  const { announceType, activityCodes, supplierIds } = watchedValues;

  const invitedSuppliers = form.getFieldValue("invitedSuppliers");

  const handleProcurementMethod = (value) => {
    const updates = {
      announceType: "open",
    };

    if (value === "tender") {
      let buyerDocs = form.getFieldValue("buyerDocs") || [];

      if (
        !buyerDocs?.find(
          ({ file }) => file?.[0]?.name === DEFAULT_TENDER_FILE.name,
        )
      ) {
        buyerDocs.unshift(DEFAULT_TENDER_DOC);
        buyerDocs = buyerDocs.map((doc, index) => ({ ...doc, key: index + 1 }));
      }

      updates["buyerDocs"] = buyerDocs;
    }

    form.setFieldsValue(updates);
  };

  return (
    <Row gutter={[24, 16]}>
      <Col span={6}>
        <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
          Зарын дэлгэрэнгүй мэдээлэл
        </h4>
      </Col>
      <Col span={18}>
        <Form.Item
          name="activityCodes"
          label={
            <Flex gap="small">
              <span>Ангилал</span>
              <CountBadge count={activityCodes?.length} />
            </Flex>
          }
          rules={[
            {
              required: true,
              message: "Ангилал оруулна уу!",
            },
          ]}
          className="w-full"
        >
          <SelectCategories />
        </Form.Item>

        <Flex gap="large" className="w-full">
          <Form.Item
            label="Худалдан авалтын арга"
            name="procurementMethod"
            className="w-full"
            required
          >
            <Select
              options={PROCUREMENT_METHODS}
              onChange={handleProcurementMethod}
            />
          </Form.Item>

          <Form.Item
            name="announceType"
            label="Зарлах хэлбэр"
            className="w-full"
            required
          >
            <SelectAnnounceType />
          </Form.Item>

          <Form.Item
            label="Төсөв (MNT)"
            name={["budget", "amount"]}
            className="w-full max-w-[50%]"
          >
            <InputNumber placeholder="-" />
          </Form.Item>
        </Flex>
        {announceType === "closed" && (
          <div className="mt-4">
            <Form.Item
              name="supplierIds"
              label={
                <Flex gap="small">
                  <span>Урилга илгээх нийлүүлэгчийн нэр</span>
                  <CountBadge count={supplierIds?.length} />
                </Flex>
              }
              rules={[{ required: true }]}
            >
              <SelectInvitedSuppliers invitedSuppliers={invitedSuppliers} />
            </Form.Item>
          </div>
        )}
      </Col>
    </Row>
  );
});

CommonFields.displayName = "CommonFields";

export default CommonFields;
