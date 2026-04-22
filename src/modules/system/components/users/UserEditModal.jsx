import { Tabs, Form } from "antd";

import { EnhancedTable, FormModal } from "../../../common/components";
import {
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";

import { useEditSystemUser } from "../../hooks/users/useEditSystemUser";
import { useUserHistory } from "../../hooks/users/useUserHistory";
import UserEditForm from "./UserEditForm";

export default function UserEditModal({ open, setOpen, formData }) {
  const [form] = Form.useForm();

  const { mutate, loading } = useEditSystemUser();

  const onOk = () => {
    form.submit();
  };

  const modalProps = {
    open,
    modalTitle: "Хэрэглэгчийн дэлгэрэнгүй",
    okText: "Хадгалах",
    onOk,
    onCancel: () => setOpen(!open),
    submitLoading: loading,
  };

  return (
    <FormModal {...modalProps}>
      <UserEditTabs
        formData={formData}
        form={form}
        mutate={mutate}
        setOpen={setOpen}
      />
    </FormModal>
  );
}

const UserHistory = ({ formData }) => {
  const { systemUserHistory = {}, loading } = useUserHistory(formData._id);

  const columns = useTableColumns([
    {
      title: "Үйлдэл",
      render: ({ action }) => action,
      key: "action",
      sorter: false,
    },
    {
      title: "Өөрчилсөн ажилтан",
      render: ({ name }) => name,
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

  const data = [
    {
      action: "Үүсгэсэн",
      name: systemUserHistory.createdUser,
      date: TableFormatters.date(systemUserHistory.createdDate),
    },
    {
      action: "Өөрчилсөн",
      name: systemUserHistory.modifiedUser || "-",
      date: systemUserHistory?.modifiedDate
        ? TableFormatters.date(systemUserHistory.modifiedDate)
        : "-",
    },
  ];

  return (
    <EnhancedTable
      data={data}
      columns={columns}
      rowKey={({ name }) => name}
      loading={loading}
    />
  );
};

const UserEditTabs = (props) => {
  const items = [
    {
      key: "1",
      label: "Ерөнхий мэдээлэл",
      children: <UserEditForm {...props} />,
    },

    {
      key: "2",
      label: "Түүх",
      children: <UserHistory {...props} />,
    },
  ];

  return <Tabs defaultActiveKey="1" items={items} />;
};
