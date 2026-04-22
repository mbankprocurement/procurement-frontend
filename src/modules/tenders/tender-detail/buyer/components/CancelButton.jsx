import { useState } from "react";
import { Button, App } from "antd";
import { ConfirmationModal } from "@common/components";
import { useCancelTender } from "../hooks";
import CancelModal from "./CancelModal";

export default function CancelButton({ tender }) {
  const { message } = App.useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [cancelReasons, setCancelReasons] = useState(null);

  const { cancelTender, loading } = useCancelTender({
    onCompleted: () => {
      message.success("Тендер амжилттай цуцлагдлаа");
      setConfirmOpen(false);
      setCancelReasons(null);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });

  const handleCancelModalOk = (values) => {
    setCancelReasons(values);
    setModalOpen(false);
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    if (cancelReasons) {
      cancelTender({
        variables: {
          tenderId: tender._id,
          ...cancelReasons,
        },
      });
    }
  };

  return (
    <>
      <Button danger onClick={() => setModalOpen(true)}>
        Цуцлах
      </Button>

      <CancelModal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleCancelModalOk}
      />

      <ConfirmationModal
        open={confirmOpen}
        loading={loading}
        onCancel={() => setConfirmOpen(false)}
        onOk={handleConfirm}
      />
    </>
  );
}
