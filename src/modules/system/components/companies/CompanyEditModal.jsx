import { Form, Tabs } from "antd";

import { EnhancedTable, FormModal } from "../../../common/components";
import { useEditCompany } from "../../hooks/companies/useEditCompany";

import {
  TableFormatters,
  useTableColumns,
} from "../../../common/components/EnhancedTable";
import { useCompanyHistory } from "../../hooks/companies/useCompanyHistory";
import CompanyEditForm from "./CompanyEditForm";

export default function CompanyEditModal({ open, setOpen, formData }) {
  const [form] = Form.useForm();
  const { mutate, loading } = useEditCompany();

  const onOk = () => {
    form.submit();
  };

  const modalProps = {
    open,
    modalTitle: "Компани засах",
    okText: "Хадгалах",
    onOk,
    onCancel: () => setOpen(false),
    submitLoading: loading,
  };

  return (
    <FormModal {...modalProps}>
      <CompanyEditTabs
        form={form}
        mutate={mutate}
        setOpen={setOpen}
        formData={formData}
      />
    </FormModal>
  );
}

const CompanyHistory = ({ formData }) => {
  const { branchCompanyHistory = {}, loading } = useCompanyHistory(
    formData._id,
  );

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
      name: branchCompanyHistory?.createdUser,
      date: TableFormatters.date(branchCompanyHistory?.createdDate),
    },
    {
      action: "Өөрчилсөн",
      name: branchCompanyHistory?.modifiedUser || "-",
      date: TableFormatters.date(branchCompanyHistory?.modifiedDate),
    },
  ];

  return (
    <EnhancedTable
      data={data}
      columns={columns}
      loading={loading}
      rowKey={({ action }) => action}
    />
  );
};

const CompanyEditTabs = (props) => {
  const items = [
    {
      key: "1",
      label: "Ерөнхий мэдээлэл",
      children: <CompanyEditForm {...props} />,
    },

    {
      key: "2",
      label: "Түүх",
      children: <CompanyHistory {...props} />,
    },
  ];

  return <Tabs defaultActiveKey="1" items={items} />;
};
