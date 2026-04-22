import { Tabs } from "antd";
import {
  EnhancedTable,
  TableFormatters,
  useTableColumns,
} from "../../common/components/EnhancedTable";
import { useMemo } from "react";

const TAB_ITEMS = {
  form: (component) => ({
    key: "form",
    label: "Ерөнхий мэдээлэл",
    children: component,
  }),
  table: (component) => ({
    key: "table",
    label: "Түүх",
    children: component,
  }),
};

function ActionsTable({ formData }) {
  const columns = useTableColumns([
    {
      title: "Үйлдэл",
      render: ({ action }) => action,
      key: "action",
      sorter: false,
    },
    {
      title: "Өөрчилсөн ажилтан",
      render: ({ email }) => email,
      key: "name",
      sorter: false,
    },
    {
      title: "Огноо",
      render: ({ date }) => date,
      key: "date",
      sorter: false,
    },
  ]);

  const data = useMemo(() => {
    const { createdUser, createdAt, updatedUser, updatedAt } = formData;

    const baseData = [
      {
        action: "Үүсгэсэн",
        email: createdUser.email,
        date: TableFormatters.date(createdAt),
      },
    ];

    // Use a declarative, non-mutating way to build the array
    if (updatedUser) {
      return [
        ...baseData,
        {
          action: "Өөрчилсөн",
          email: updatedUser.email,
          date: TableFormatters.date(updatedAt),
        },
      ];
    }

    return baseData;
  }, [formData]);

  return (
    <EnhancedTable
      data={data}
      columns={columns}
      rowKey={({ action }) => action}
    />
  );
}

export function ModalTabs({ formComponent: FormComponent, formData }) {
  if (!formData) {
    return null;
  }

  const tabItems = [
    TAB_ITEMS.form(<FormComponent formData={formData} />),
    TAB_ITEMS.table(<ActionsTable formData={formData} />),
  ];

  return <Tabs defaultActiveKey="form" items={tabItems} />;
}
