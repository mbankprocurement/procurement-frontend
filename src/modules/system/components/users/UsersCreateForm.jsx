import { App } from "antd";
import { GenericForm } from "../../../common/components";
import { useUserFormFields } from "../../hooks/users/useUserFormFields";

export default function UserCreateForm({ form, mutate, setOpen }) {
  const { message } = App.useApp();
  const formFields = useUserFormFields();

  const onSubmit = (values) => {
    mutate({
      input: values,
      onError: (error) => message.error(error.message),
      onSuccess: () => {
        message.success("Амжилттай хадгаллаа");
        setOpen(false);
      },
    });
  };

  return (
    <GenericForm
      fields={formFields}
      layout={{ type: "vertical", columns: 2 }}
      showActions={false}
      form={form}
      onSubmit={onSubmit}
    />
  );
}
