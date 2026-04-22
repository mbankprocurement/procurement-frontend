import { App } from "antd";
import { useCompaniesFormFields } from "../../hooks/companies/useCompaniesFormFields";
import { GenericForm } from "../../../common/components";

export default function CompanyCreateForm({ form, mutate, setOpen }) {
  const { message } = App.useApp();
  const formFields = useCompaniesFormFields(form);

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
