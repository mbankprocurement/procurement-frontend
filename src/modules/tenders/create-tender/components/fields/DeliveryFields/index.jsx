import { useCallback } from "react";
import { Row, Col, Flex, Form, Segmented } from "antd";

import { useLocationAddresses } from "@/modules/system/hooks/locations/use_queries";
import SelectLocation from "./SelectLocation";
import ManualLocation from "./ManualLocation";
import DeliveryDates from "./DeliveryDates";
import { LOCATION_TYPES, LOCATION_TYPE_OPTIONS } from "./constants";

function LocationSection() {
  const form = Form.useFormInstance();
  const locationType = Form.useWatch(["delivery", "locationType"], form);

  const { addressData, loading } = useLocationAddresses({
    onCompleted: () => {
      const currentLocations = form.getFieldValue(["delivery", "locations"]);
      if (!currentLocations || currentLocations.length === 0) {
        form.setFieldValue(["delivery", "locations"], [null]);
      }
    },
  });

  const handleTypeChange = useCallback(() => {
    form.setFieldValue(["delivery", "manualLocations"], [""]);
    form.setFieldValue(["delivery", "locations"], [null]);
  }, [form]);

  return (
    <div className="mt-4">
      <div className="mb-4 flex justify-end">
        <Form.Item name={["delivery", "locationType"]} noStyle>
          <Segmented
            options={LOCATION_TYPE_OPTIONS}
            onChange={handleTypeChange}
          />
        </Form.Item>
      </div>

      {locationType === LOCATION_TYPES.SELECTED ? (
        <SelectLocation
          options={addressData?.results || []}
          loading={loading}
        />
      ) : (
        <ManualLocation />
      )}
    </div>
  );
}

function DeliveryFields() {
  return (
    <Row gutter={[24, 16]}>
      <Col span={6}>
        <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
          Худалдан авалтын хугацаа
        </h4>
      </Col>

      <Col span={18}>
        <Flex gap="large" className="w-full">
          <DeliveryDates />
        </Flex>
      </Col>

      <Col span={6}>
        <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
          Худалдан авалтын байршил
        </h4>
      </Col>

      <Col span={18}>
        <LocationSection />
      </Col>
    </Row>
  );
}

export default DeliveryFields;
