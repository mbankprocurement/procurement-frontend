import { App } from "antd";
import { GenericForm } from "../../../common/components";
import { useCompaniesFormFields } from "../../hooks/companies/useCompaniesFormFields";

export default function CompanyEditForm({ form, mutate, setOpen, formData }) {
  const { message } = App.useApp();
  const formFields = useCompaniesFormFields(form, {
    showFetchButton: false,
    showCompanyName: false,
    showRegistrationFields: true,
    mode: "custom",
  });

  const onSubmit = (values) => {
    mutate({
      input: {
        ...values,
        selectedCompanyId: formData._id,
      },

      onError: (error) => message.error(error.message),
      onSuccess: () => {
        message.success("Амжилттай хадгаллаа");
        setOpen(false);
      },
    });
  };

  const initialValues = generateInitialValues(formData);

  return (
    <GenericForm
      fields={formFields}
      layout={{ type: "vertical", columns: 2 }}
      showActions={false}
      form={form}
      initialValues={initialValues}
      onSubmit={onSubmit}
    />
  );
}

const generateInitialValues = (values) => {
  const profilePicture = values.profilePicture ? [values.profilePicture] : null;
  return {
    ...values,
    profilePicture,
  };
};
