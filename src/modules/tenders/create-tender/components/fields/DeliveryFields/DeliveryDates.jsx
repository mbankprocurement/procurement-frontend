import { Form, Select } from "antd";
import dayjs from "dayjs";

import { DatePicker } from "@common/components";
import {
  DELIVERY_KINDS,
  VALIDATION_MESSAGES,
  DATE_VALIDATOR,
} from "./constants";

function DeliveryDates() {
  return (
    <div className="flex w-full gap-4">
      <Form.Item
        name={["delivery", "kind"]}
        label="Худалдан авалтын төрөл"
        rules={[
          {
            required: true,
            message: VALIDATION_MESSAGES.DELIVERY_KIND_REQUIRED,
          },
        ]}
        className="w-full"
      >
        <Select options={DELIVERY_KINDS} placeholder="Сонгох" />
      </Form.Item>

      <Form.Item
        name={["delivery", "startDate"]}
        label="Бараа, ажил үйлчилгээ эхлэх огноо"
        rules={[
          ({ getFieldValue }) => ({
            validator(_, value) {
              const endDate = getFieldValue(["delivery", "endDate"]);
              if (!value && !endDate) {
                return Promise.reject(
                  new Error(VALIDATION_MESSAGES.DATE_REQUIRED),
                );
              }
              return Promise.resolve();
            },
          }),
        ]}
        className="w-full"
      >
        <DatePicker
          placeholder="Сонгох"
          className="w-full"
          showNow={false}
          disabledDate={(current) => {
            const yesterday = dayjs().add(-1, "days");
            return yesterday >= current;
          }}
        />
      </Form.Item>

      <Form.Item
        name={["delivery", "endDate"]}
        label="Бараа, ажил үйлчилгээ дуусах огноо"
        dependencies={[["delivery", "startDate"]]}
        rules={[({ getFieldValue }) => DATE_VALIDATOR(getFieldValue)]}
        className="w-full"
      >
        <DatePicker
          placeholder="Сонгох"
          className="w-full"
          showNow={false}
          disabledDate={(current) => {
            const yesterday = dayjs().add(-1, "days");
            return yesterday >= current;
          }}
        />
      </Form.Item>
    </div>
  );
}

export default DeliveryDates;
