import { memo, useState, useMemo, useCallback } from "react";
import { Button, Modal, Input, App } from "antd";
import { useParams } from "react-router-dom";

import { CustomRadioOption } from "@common/components";
import { CompanyNameCell } from "@modules/companies/components/list/TableCells";

import { CheckCircle, TimesCircleIcon } from "@assets/icons";
import { useConfirmPrequalification } from "@modules/tenders/hooks/detail/useSuppliers";

const APPROVAL_OPTIONS = [
  {
    label: "Зөвшөөрсөн",
    value: "qualified",
    icon: <CheckCircle className="h-4 w-4 text-[#52C41A]" />,
  },
  {
    label: "Татгалзсан",
    value: "unQualified",
    icon: <TimesCircleIcon className="h-4 w-4 text-[#F5222D]" />,
  },
];

const MODAL_CLASS_NAMES = {
  header: "py-3 px-4 m-0",
  footer: "py-2 px-4 mx-0 my-2 bg-[#F5F5F5] rounded-lg",
  body: "border-t-[0.5px] border-[#E8E8E8] p-4",
};

const ApprovalModal = memo(({ isOpen, onClose, data }) => {
  const [value, setValue] = useState("");
  const [reason, setReason] = useState("");

  const { message } = App.useApp();

  const { confirmPrequalification, loading } = useConfirmPrequalification({
    onCompleted: () => {
      message.success("Амжилттай");
      onClose();
    },
  });

  const isFormValid = useMemo(() => {
    if (!value) return false;
    if (value === "qualified") return true;
    return value === "unQualified" && reason.trim().length > 0;
  }, [value, reason]);

  const buttonType = useMemo(() => {
    return isFormValid ? "primary" : "default";
  }, [isFormValid]);

  // Event handlers
  const handleDecisionChange = useCallback((newValue) => {
    setValue(newValue);
    // Clear reason when switching to confirmed
    if (newValue === "qualified") {
      setReason("");
    }
  }, []);

  const handleReasonChange = useCallback((e) => {
    setReason(e.target.value);
  }, []);

  const { id: tenderId } = useParams();

  const handleConfirm = useCallback(() => {
    if (!isFormValid || !value) return;
    const decision = {
      state: value,
      ...(value === "unQualified" && {
        prequalificationException: reason.trim(),
      }),
    };

    confirmPrequalification({
      variables: {
        ...decision,
        tenderId,
        tenderResponseId: data._id,
        supplier: data.supplier._id,
      },
    });
  }, [
    isFormValid,
    value,
    reason,
    confirmPrequalification,
    tenderId,
    data._id,
    data.supplier._id,
  ]);

  const handleClose = useCallback(() => {
    // Reset form state on close
    setValue("");
    setReason("");
    onClose();
  }, [onClose]);

  // Modal footer
  const footer = useMemo(
    () => [
      <Button key="cancel" onClick={handleClose} disabled={loading}>
        Буцах
      </Button>,
      <Button
        key="confirm"
        type={buttonType}
        disabled={!isFormValid || loading}
        loading={loading}
        onClick={handleConfirm}
      >
        Батлах
      </Button>,
    ],
    [buttonType, isFormValid, loading, handleClose, handleConfirm],
  );

  return (
    <Modal
      title={<CompanyNameCell {...data?.supplier} showBadges={false} />}
      footer={footer}
      open={isOpen}
      onCancel={handleClose}
      classNames={MODAL_CLASS_NAMES}
      styles={{
        content: {
          padding: 0,
        },
        header: {
          margin: 0,
          padding: "12px 16px 12px 16px",
        },

        footer: {
          padding: "12px 16px 12px 16px",
          background: "#F5F5F5",
          borderRadius: "8px",
        },
      }}
      destroyOnHidden
    >
      <div className="flex flex-col gap-4 px-4">
        <FormField label="Шийдвэр" required>
          <CustomRadioOption
            options={APPROVAL_OPTIONS}
            value={value}
            onChange={handleDecisionChange}
            disabled={loading}
          />
        </FormField>

        {value === "unQualified" && (
          <FormField label="Шалтгаан" required>
            <Input.TextArea
              value={reason}
              onChange={handleReasonChange}
              placeholder="Татгалзсан шалтгааныг бичнэ үү..."
              rows={3}
              maxLength={500}
              showCount
              disabled={loading}
            />
          </FormField>
        )}
      </div>
    </Modal>
  );
});

ApprovalModal.displayName = "ApprovalModal";

const FormField = memo(({ label, required = false, children }) => (
  <div className="mt-4 flex flex-col gap-2">
    <div className="flex gap-0.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {required && (
        <span className="text-red-500" aria-label="required">
          *
        </span>
      )}
    </div>
    {children}
  </div>
));

FormField.displayName = "FormField";

export default ApprovalModal;
