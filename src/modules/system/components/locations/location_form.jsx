import { useState, useCallback } from "react";
import { Select, Form, Input } from "antd";

import { useSystemCompanies } from "../../hooks/companies/useBranchCompanies";
import {
  useCities,
  useDistricts,
  useKhoroos,
} from "../../hooks/locations/use_queries";
import { CountBadge } from "../../../common/components";

const SelectCompanies = ({ value, onChange }) => {
  const [options, setOptions] = useState([]);

  const { loading, error } = useSystemCompanies({
    variables: {
      status: "active",
    },
    onCompleted: (data) => {
      const companies = data.systemCompanies.results || [];

      const sortedCompanies = [...companies].sort((a, b) =>
        (a.fullCompanyName || "").localeCompare(b.fullCompanyName || ""),
      );

      setOptions(sortedCompanies);
    },
  });

  if (error) {
    console.error(error.message);
    return null;
  }

  return (
    <Select
      loading={loading}
      placeholder="Сонгох"
      options={options}
      mode="multiple"
      fieldNames={{
        label: "fullCompanyName",
        value: "_id",
      }}
      value={value}
      onChange={onChange}
    />
  );
};

const CITY_UB = "Улаанбаатар хот";

const SelectCities = ({ value }) => {
  const form = Form.useFormInstance();
  const ADDRESS_CITY_PATH = ["address", "city"];

  const { data, loading, error } = useCities({
    onCompleted: (data) => {
      const defaultCity = data.cities.find((city) => {
        return city.name === CITY_UB;
      });

      form.setFieldValue(
        ADDRESS_CITY_PATH,
        form.getFieldValue(ADDRESS_CITY_PATH) || defaultCity._id,
      );
    },
  });

  const handleSelect = useCallback(
    (value) => {
      form.setFieldValue(["address", "city"], value);
      form.setFieldValue(["address", "district"], null);
      form.setFieldValue(["address", "khoroo"], null);
    },
    [form],
  );

  if (error) {
    console.error(error.message);
    return null;
  }

  return (
    <Select
      placeholder="Сонгох"
      showSearch
      options={data}
      onChange={handleSelect}
      value={value}
      loading={loading}
      fieldNames={{
        label: "name",
        value: "_id",
      }}
      filterOption={(input, option) =>
        String(option?.label ?? option?.name ?? "")
          .toLowerCase()
          .includes(input.toLowerCase())
      }
    />
  );
};

const SelectDistricts = ({ value }) => {
  const form = Form.useFormInstance();
  const selectedCityId = Form.useWatch(["address", "city"], form);

  const { data, loading, error } = useDistricts({
    variables: {
      cityId: selectedCityId,
    },
    skip: !selectedCityId,
  });

  const handleSelect = useCallback(
    (value) => {
      form.setFieldValue(["address", "district"], value);
      form.setFieldValue(["address", "khoroo"], null);
    },
    [form],
  );

  if (error) {
    console.error(error.message);
    return null;
  }

  return (
    <Select
      placeholder="Сонгох"
      disabled={!selectedCityId}
      options={data}
      onChange={handleSelect}
      value={value}
      loading={loading}
      fieldNames={{
        label: "name",
        value: "_id",
      }}
      showSearch
      filterOption={(input, option) =>
        String(option?.label ?? option?.name ?? "")
          .toLowerCase()
          .includes(input.toLowerCase())
      }
    />
  );
};

const SelectKhoroos = ({ value, onChange }) => {
  const form = Form.useFormInstance();
  const selectedDistrictId = Form.useWatch(["address", "district"], form);

  const { data, loading, error } = useKhoroos({
    variables: {
      districtId: selectedDistrictId,
    },
    skip: !selectedDistrictId,
  });

  const handleSelect = useCallback(
    (value) => {
      onChange(value);
    },
    [onChange],
  );

  if (error) {
    console.error(error.message);
    return null;
  }

  return (
    <Select
      placeholder="Сонгох"
      disabled={!selectedDistrictId}
      options={data}
      onChange={handleSelect}
      value={value}
      loading={loading}
      fieldNames={{
        label: "name",
        value: "_id",
      }}
      showSearch
      filterOption={(input, option) =>
        String(option?.label ?? option?.name ?? "")
          .toLowerCase()
          .includes(input.toLowerCase())
      }
    />
  );
};

export const LocationForm = () => {
  const form = Form.useFormInstance();
  const companies = Form.useWatch("companies", form);

  return (
    <>
      <Form.Item
        label={
          <div className="flex gap-2">
            <span>Хамаарах компани</span>
            <CountBadge count={companies?.length} />
          </div>
        }
        name="companies"
        rules={[
          {
            required: true,
          },
        ]}
      >
        <SelectCompanies />
      </Form.Item>

      <div className="flex gap-4">
        <Form.Item
          label="Аймаг, хот"
          name={["address", "city"]}
          rules={[
            {
              required: true,
            },
          ]}
          className="w-full"
        >
          <SelectCities />
        </Form.Item>
        <Form.Item
          label="Сум, дүүрэг"
          name={["address", "district"]}
          rules={[
            {
              required: true,
            },
          ]}
          required
          className="w-full"
        >
          <SelectDistricts />
        </Form.Item>
        <Form.Item
          label="Баг, хороо"
          name={["address", "khoroo"]}
          rules={[
            {
              required: true,
            },
          ]}
          required
          className="w-full"
        >
          <SelectKhoroos />
        </Form.Item>
      </div>
      <Form.Item
        label="Барилга, байршил"
        name={["address", "apartment"]}
        rules={[
          {
            required: true,
          },
        ]}
        className="w-full"
      >
        <Input placeholder="Барилга, байршил" type="text" />
      </Form.Item>
    </>
  );
};
