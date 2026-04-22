import { memo, useEffect } from "react";
import { Form, Flex, Input, Checkbox, Col, Row, Select } from "antd";

import { useBranchCompanyOptions } from "@/modules/system/hooks/companies/useBranchCompanyOptions";
import { useAccessOfficers } from "@/modules/tenders/hooks/create/useTenderCreate";
import { useAppContext } from "@/app/providers/AppProvider";
import { Phone, UserIcon } from "@/assets/icons";

const SelectAccessOfficer = ({ value, onChange }) => {
  const form = Form.useFormInstance();
  const subscriberId = Form.useWatch("subscriber", form);
  const { currentUser } = useAppContext();

  // Populate access officer data to form when access officers fetched
  const handleComplete = (data = []) => {
    const currentAccessOfficerValue = form.getFieldValue("accessOfficer");
    if (currentAccessOfficerValue) return;
    const defaultUser =
      data.find(({ _id }) => _id === currentUser._id) || data[0];
    if (defaultUser) {
      form.setFieldsValue({
        accessOfficer: defaultUser._id,
        accessOfficerRole: defaultUser?.position,
        accessOfficerPhone: defaultUser?.phoneNumber,
      });
    }
  };

  const { options, loading } = useAccessOfficers(subscriberId, handleComplete);

  // Sync access officers related data
  const handleChange = (value) => {
    const selectedAccessOfficer = options.find(({ _id }) => _id === value);
    form.setFieldsValue({
      accessOfficerRole: selectedAccessOfficer.position,
      accessOfficerPhone: selectedAccessOfficer.phoneNumber,
    });

    onChange(value);
  };

  if (!options?.length) return null;

  return (
    <Select
      options={options}
      value={value}
      onChange={handleChange}
      loading={loading}
      prefix={<UserIcon className="flex h-4 w-4 items-center" />}
      filterSort={(optionA, optionB) => {
        const labelA = optionA.label.slice(2);
        const labelB = optionB.label.slice(2);
        return labelA.localeCompare(labelB);
      }}
    />
  );
};

const SelectSubscriber = ({ value, onChange }) => {
  const form = Form.useFormInstance();

  const { options, loading } = useBranchCompanyOptions();
  options.sort((a, b) => a?.label.localeCompare(b?.label));
  const { currentUser } = useAppContext();

  // Populate form data when component is mounted
  useEffect(() => {
    const firstResponsibleCompanyId = currentUser?.responsibleCompanyIds?.[0];

    const defaultCompany =
      options?.find(({ value }) => value === firstResponsibleCompanyId) ||
      options?.[0];

    onChange(value ? value : defaultCompany?.value);
  }, [currentUser?.responsibleCompanyIds, onChange, options, value]);

  const handleChange = (value) => {
    onChange(value);

    form.setFieldsValue({
      accessOfficer: null,
      accessOfficerRole: null,
      accessOfficerPhone: null,
    });
  };

  if (!options?.length) {
    return null;
  }

  if (!options?.length) return null;

  return (
    <Select
      options={options}
      value={value || options[0]?.value}
      onChange={handleChange}
      loading={loading}
    />
  );
};

const SubscriberFields = memo(() => {
  return (
    <Row gutter={[24, 16]}>
      <Col span={6}>
        <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">Захиалагч</h4>
      </Col>
      <Col span={18}>
        <Form.Item
          name="tenderName"
          label="Худалдан авалтын нэр"
          rules={[{ required: true }]}
        >
          <Input autoFocus={true} placeholder="-" />
        </Form.Item>
        <Flex gap="large">
          <Form.Item
            label="Захиалагч"
            name="subscriber"
            required
            className="w-full"
          >
            <SelectSubscriber />
          </Form.Item>
          <Form.Item
            name="accessOfficer"
            label="Хариуцах ажилтны нэр"
            required
            className="w-full"
          >
            <SelectAccessOfficer />
          </Form.Item>
        </Flex>
        <Flex gap="large">
          <Form.Item
            name="accessOfficerRole"
            label="Албан тушаал"
            required
            className="w-full"
          >
            <Input disabled />
          </Form.Item>
          <Form.Item
            name="accessOfficerPhone"
            label="Холбоо барих утас"
            className="mb-0 w-full"
            required
          >
            <Input
              prefix={
                <Phone className="flex h-4 w-4 items-center text-[#717680]" />
              }
              disabled
            />
          </Form.Item>
        </Flex>
        <Flex gap="small">
          <div className="w-full" />
          <div className="ml-4 w-full">
            <Form.Item name="hideContactInfo" noStyle valuePropName="checked">
              <Checkbox className="text-sm text-[#838383]">
                Утасны дугаарыг зар дээр нуух
              </Checkbox>
            </Form.Item>
          </div>
        </Flex>
      </Col>
    </Row>
  );
});

SubscriberFields.displayName = "SubscriberFields";

export default SubscriberFields;
