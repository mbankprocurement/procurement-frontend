import { Modal, Button } from "antd";
import { useMemo } from "react";

import { TriangleExclamation } from "../../../assets/icons";

const MODAL_CLASS_NAMES = {
  footer: "p-3 m-0",
  body: "p-4 mx-0",
  content: "p-0",
};

export default function ConfirmationModal({
  onCancel,
  onOk,
  loading,
  label = "Баталгаажуулах",
  ...props
}) {
  const footer = useMemo(
    () => [
      <Button key="cancel" onClick={onCancel} disabled={loading}>
        Үгүй
      </Button>,
      <Button key="confirm" type="primary" onClick={onOk} loading={loading}>
        Тийм
      </Button>,
    ],
    [loading, onCancel, onOk],
  );

  return (
    <Modal
      {...props}
      classNames={MODAL_CLASS_NAMES}
      onCancel={onCancel}
      footer={footer}
    >
      <div className="flex gap-2">
        <div className="h-8 w-8 rounded-lg bg-[#FFF4E8] p-1.5">
          <TriangleExclamation className="h-5 w-5 text-[#FA8C16]" />
        </div>

        <div className="flex flex-col gap-1">
          <h4 className="m-0 font-semibold text-[#111111]">{label}</h4>
          <span>Та энэ үйлдлийг хийхдээ итгэлтэй байна уу?</span>
        </div>
      </div>
    </Modal>
  );
}
