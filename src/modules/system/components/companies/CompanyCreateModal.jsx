import { Form } from "antd";

import { FormModal } from "../../../common/components";
import { useCreateCompany } from "../../hooks/companies/useCreateCompany";
import CompanyCreateForm from "./CompanyCreateForm";

export default function CompanyCreateModal({ open, setOpen }) {
  const [form] = Form.useForm();
  const { mutate, loading } = useCreateCompany();

  const onOk = () => {
    form.submit();
  };

  const modalProps = {
    open,
    modalTitle: "Компани нэмэх",
    okText: "Нэмэх",
    onOk,
    onCancel: () => setOpen(false),
    submitLoading: loading,
  };

  return (
    <FormModal {...modalProps}>
      <CompanyCreateForm form={form} mutate={mutate} setOpen={setOpen} />
    </FormModal>
  );
}
