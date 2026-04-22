import { Button } from "antd";

import { Send as SendIcon } from "@assets/icons";
import { ConfirmationModal } from "@common/components";

export function SubmitTender({ setOpen, ...props }) {
  const onCancel = () => {
    setOpen(false);
  };

  const modalProps = {
    ...props,
    onCancel,
  };

  return (
    <>
      <Button
        htmlType="submit"
        type="primary"
        icon={<SendIcon className="flex h-4 w-4 items-center" />}
      >
        Нийтлэх
      </Button>
      <ConfirmationModal {...modalProps} />
    </>
  );
}
