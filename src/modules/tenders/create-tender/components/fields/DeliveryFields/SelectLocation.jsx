import { useMemo, useCallback } from "react";
import { Button, Form, Select, Table } from "antd";
import PropTypes from "prop-types";

import { Plus, Trash } from "@/assets/icons";
import { VALIDATION_MESSAGES, VALIDATION_RULES } from "./constants";
import { formatLocationOption, sortOptionsByLabel } from "./utils";

const EMPTY_ARRAY = [];

function SelectLocation({ options, loading }) {
  const form = Form.useFormInstance();
  const locations =
    Form.useWatch(["delivery", "locations"], form) || EMPTY_ARRAY;

  const sortedOptions = useMemo(
    () => sortOptionsByLabel(options.map(formatLocationOption)),
    [options],
  );

  const getFilteredOptions = useCallback(
    (currentValue) => {
      return sortedOptions.filter((option) => {
        const isAlreadySelected = locations?.includes(option.value);
        const isThisRowsValue = option.value === currentValue;
        return !isAlreadySelected || isThisRowsValue;
      });
    },
    [sortedOptions, locations],
  );

  return (
    <div className="mt-4 flex flex-col gap-4">
      <Form.List name={["delivery", "locations"]}>
        {(fields, { add, remove }) => {
          const handleAdd = () => {
            add(null);
          };

          const handleDelete = (index) => {
            remove(index);
          };

          const columns = [
            {
              title: "№",
              key: "index",
              width: 50,
              render: (_, __, index) => index + 1,
            },
            {
              title: "Байршил",
              key: "location",
              render: (_, field) => {
                const currentValue = locations?.[field.name];
                const filteredOptions = getFilteredOptions(currentValue);

                return (
                  <Form.Item
                    // {...field}

                    name={field.name}
                    className="m-0"
                    rules={[VALIDATION_RULES.location]}
                    validateTrigger={["onChange", "onBlur"]}
                  >
                    <Select
                      className="w-full"
                      optionFilterProp="label"
                      filterOption
                      placeholder="Сонгох"
                      options={filteredOptions}
                      loading={loading}
                      disabled={loading}
                      showSearch
                    />
                  </Form.Item>
                );
              },
            },
            {
              key: "actions",
              width: 50,
              render: (_, field, index) =>
                index !== 0 ? (
                  <Button
                    className="flex h-10 w-10 items-center justify-center"
                    type="text"
                    icon={<Trash className="h-4 w-4 text-[#11111180]" />}
                    onClick={() => handleDelete(field.name)}
                  />
                ) : null,
            },
          ];

          return (
            <>
              <Form.Item
                className="mb-0"
                validateStatus={fields.length === 0 ? "error" : ""}
                help={
                  fields.length === 0
                    ? VALIDATION_MESSAGES.LOCATION_REQUIRED
                    : undefined
                }
              >
                <Table
                  dataSource={fields}
                  columns={columns}
                  pagination={false}
                  rowKey="key"
                  locale={{ emptyText: "Мэдээлэл байхгүй" }}
                  size="small"
                />
              </Form.Item>

              <Button
                type="dashed"
                icon={<Plus className="flex h-4 w-4 items-center" />}
                block
                onClick={handleAdd}
                disabled={loading}
              >
                Мөр нэмэх
              </Button>
            </>
          );
        }}
      </Form.List>
    </div>
  );
}

SelectLocation.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      address: PropTypes.shape({
        city: PropTypes.shape({ name: PropTypes.string }),
        district: PropTypes.shape({ name: PropTypes.string }),
        khoroo: PropTypes.shape({ name: PropTypes.string }),
        apartment: PropTypes.string,
      }),
    }),
  ).isRequired,
  loading: PropTypes.bool.isRequired,
};

export default SelectLocation;
