import { DatePicker, ConfigProvider, Col, Row, Flex, Form } from "antd";
import { useCallback, useEffect } from "react";
import dayjs from "dayjs";
import locale from "antd/locale/mn_MN";
import "dayjs/locale/mn";
dayjs.locale("mn");

import { Calendar } from "@/assets/icons";

export const SelectDatePicker = ({ value, onChange, minDate, id }) => {
  const range = useCallback((start, end) => {
    const result = [];
    for (let i = start; i < end; i++) {
      result.push(i);
    }
    return result;
  }, []);

  const filterHours = useCallback((hour) => {
    if (hour < 7 || hour > 18) return true;
  }, []);

  const disabledHours = range(0, 24).filter(filterHours);

  // This must be a function that returns the config object
  const disabledDateTime = useCallback(
    () => ({
      disabledHours: () => disabledHours,
    }),
    [disabledHours],
  );

  return (
    <ConfigProvider locale={locale}>
      <DatePicker
        id={id}
        value={value}
        onChange={onChange}
        placeholder="Сонгох"
        suffixIcon={<Calendar className="text-[#11111173]" />}
        showTime={{
          format: "HH:mm",
          hideDisabledOptions: true,
          defaultOpenValue: dayjs("07:00", "HH:mm"),
          minuteStep: 10,
        }}
        showNow={false}
        format="YYYY-MM-DD HH:mm"
        disabledTime={disabledDateTime}
        disabledDate={(current) => {
          // Disable dates before today
          const yesterday = dayjs().add(-1, "days");
          if (yesterday >= current) {
            return true;
          }

          if (minDate && current.isBefore(minDate, "day")) {
            return true;
          }

          const day = current.day();
          if (day === 0 || day === 6) {
            return true;
          }

          return false;
        }}
        className="w-full"
      />
    </ConfigProvider>
  );
};

const useDateDependencies = (form, rules = []) => {
  const watchedFields = rules.map((rule) => rule.field);

  const watchedValues = Form.useWatch(
    (values) => watchedFields.map((field) => values[field]),
    form,
  );

  useEffect(() => {
    const updates = {};

    rules?.forEach((rule, index) => {
      const fieldValue = watchedValues?.[index];

      rule.dependencies?.forEach((dep) => {
        const depValue = form.getFieldValue(dep.field);
        if (fieldValue && depValue && !dep.validator(fieldValue, depValue)) {
          updates[dep.field] = null;

          if (dep.cascadeClear) {
            dep.cascadeClear.forEach((cascadeField) => {
              updates[cascadeField] = null;
            });
          }
        }
      });
    });
    form.setFieldsValue(updates);
  }, [watchedValues, form, rules]);
};

const DateFields = () => {
  const form = Form.useFormInstance();
  const publishDate = Form.useWatch("publishDate", form);
  const registerDate = Form.useWatch("registerDate", form);

  useDateDependencies(form, [
    {
      field: "publishDate",
      dependencies: [
        {
          field: "registerDate",
          validator: (parent, child) => dayjs(child).isAfter(parent),
          cascadeClear: ["closeDate"],
        },
      ],
    },
    {
      field: "registerDate",
      dependencies: [
        {
          field: "closeDate",
          validator: (parent, child) => dayjs(child).isAfter(parent),
        },
      ],
    },
  ]);

  return (
    <Row gutter={[24, 14]}>
      <Col span={6}>
        <h4 className="m-0 text-sm font-semibold text-[#2A2A2A]">
          Зарын огноо
        </h4>
      </Col>
      <Col span={18}>
        <Flex gap="large">
          <Form.Item
            name="publishDate"
            label="Эхлэх огноо"
            rules={[{ required: true }]}
            className="w-full"
          >
            <SelectDatePicker />
          </Form.Item>
          <Form.Item
            name="registerDate"
            label="Бүртгэл хаах огноо"
            rules={[{ required: true }]}
            className="w-full"
          >
            <SelectDatePicker minDate={dayjs(publishDate).add(1, "d")} />
          </Form.Item>

          <Form.Item
            name="closeDate"
            label="Үнийн санал өгөх огноо"
            rules={[{ required: true }]}
            className="w-full"
          >
            <SelectDatePicker minDate={dayjs(registerDate).add(1, "d")} />
          </Form.Item>
        </Flex>
      </Col>
    </Row>
  );
};

DateFields.displayName = "DateFields";

export default DateFields;
