import { Form, App } from "antd";
import { useMemo, useCallback } from "react";

import { FormModal } from "../../../common/components";
import { useEditLocation } from "../../hooks/locations/use_mutations";
import { ModalTabs } from "../modal_tabs";
import { LocationForm } from "./location_form";

export default function EditLocation({ open, setOpen, locationData }) {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const { editLocation, loading } = useEditLocation();

  const formData = useMemo(() => {
    if (!locationData) return {};

    const { companies, address } = locationData;

    const companyIds = companies.map((company) => company._id);

    return {
      ...locationData,
      companies: companyIds,
      address: {
        city: address.city._id,
        district: address.district._id,
        khoroo: address.khoroo._id,
        apartment: address.apartment,
      },
    };
  }, [locationData]);

  const onFinish = useCallback(
    (formValues) => {
      editLocation({
        variables: {
          locationId: locationData._id,
          input: formValues,
        },
        onCompleted: () => {
          message.success("Амжилттай хадгаллаа");
          setOpen(false);
        },
        onError: (error) => {
          console.error("Edit location failed:", error);
          message.error("Алдаа гарлаа");
        },
      });
    },
    [editLocation, locationData?._id, message, setOpen],
  );

  const onOk = useCallback(() => {
    form.submit();
  }, [form]);

  const onCancel = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const modalProps = useMemo(
    () => ({
      open,
      modalTitle: "Байршил засах",
      okText: "Хадгалах",
      onOk,
      onCancel,
      submitLoading: loading,
    }),
    [open, onOk, onCancel, loading],
  );

  if (!locationData) {
    return null;
  }

  return (
    <FormModal {...modalProps}>
      <Form
        key={locationData._id}
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={formData}
      >
        <ModalTabs formComponent={LocationForm} formData={formData} />
      </Form>
    </FormModal>
  );
}
