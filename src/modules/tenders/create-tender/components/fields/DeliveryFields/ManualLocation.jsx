import { Button, Form, Input, Table } from "antd";

import { Plus, Trash } from "@/assets/icons";
import { VALIDATION_RULES } from "./constants";

function ManualLocation() {
  return (
    <div className="mt-4 flex flex-col gap-4">
      <Form.List name={["delivery", "manualLocations"]}>
        {(fields, { add, remove }) => {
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
              render: (_, field) => (
                <Form.Item
                  // {...field}
                  name={field.name}
                  className="m-0"
                  rules={[VALIDATION_RULES.manualLocation]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <Input placeholder="Байршил оруулах" />
                </Form.Item>
              ),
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
                    onClick={() => remove(field.name)}
                  />
                ) : null,
            },
          ];

          return (
            <>
              <Form.Item className="mb-0">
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
                onClick={() => add("")}
                className="mt-4"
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

export default ManualLocation;
