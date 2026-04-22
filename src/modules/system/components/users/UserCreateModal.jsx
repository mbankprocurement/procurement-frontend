import { Form } from "antd";
import { FormModal } from "../../../common/components";

import { useCreateSystemUser } from "../../hooks/users/useCreateSystemUser";
import UserCreateForm from "./UsersCreateForm";

export default function UserCreateModal({ open, setOpen }) {
  const [form] = Form.useForm();
  const { mutate, loading } = useCreateSystemUser();

  const onOk = () => {
    form.submit();
  };

  const modalProps = {
    open,
    modalTitle: "Хэрэглэгч нэмэх",
    okText: "Нэмэх",
    onOk,
    onCancel: () => setOpen(false),
    submitLoading: loading,
  };

  return (
    <FormModal {...modalProps}>
      <UserCreateForm form={form} mutate={mutate} setOpen={setOpen} />
    </FormModal>
  );
}
