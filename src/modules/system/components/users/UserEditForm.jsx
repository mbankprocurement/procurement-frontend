import { App } from "antd";
import GenericForm from "../../../common/components/Form";
import { useUserFormFields } from "../../hooks/users/useUserFormFields";

export default function UserEditForm({ formData, form, mutate, setOpen }) {
  const { message } = App.useApp();
  const formFields = useUserFormFields();

  const initialValues = generateInitiateValues(formData);

  const onSubmit = (values) => {
    const input = {
      ...values,
      selectedUserId: formData._id,
    };
    mutate({
      input,
      onError: (error) => message.error(error.message),
      onSuccess: () => {
        setOpen(false);
        message.success("Амжилттай хадгаллаа");
      },
    });
  };

  return (
    <GenericForm
      layout={{ type: "vertical", columns: 2 }}
      showActions={false}
      fields={formFields}
      initialValues={initialValues}
      form={form}
      onSubmit={onSubmit}
    />
  );
}

function generateInitiateValues(values) {
  const profilePicture = values.profilePicture ? [values.profilePicture] : null;
  const responsibleCompanyIds = values.responsibleCompanies.map(
    (company) => company._id,
  );

  const initialValues = {
    ...values,
    profilePicture,
    responsibleCompanyIds,
  };

  return initialValues;
}
