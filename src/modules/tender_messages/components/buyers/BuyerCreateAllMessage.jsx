import { Button, Card } from "antd";
import { useState } from "react";

import { Send as SendIcon } from "../../../../assets/icons";
import BuyerAllMessagesTable from "./BuyerAllMessagesTable";
import CreateAllMessageModal from "../modals/CreateALLMessageModal";

export default function BuyerCreateAllMessage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <Card
      styles={{
        body: {
          padding: 16,
        },
        header: {
          padding: 16,
        },
      }}
      title={<CardTitle />}
      extra={<ModalButton setModalOpen={setModalOpen} />}
    >
      <BuyerAllMessagesTable />
      <CreateAllMessageModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
      />
    </Card>
  );
}

const CardTitle = () => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-base font-semibold">
        Захиалагчаас бүх оролцогчид илгээсэн мессеж
      </span>
      <span className="text-sm text-[#949494] ">
        Бүртгэл батаалгаажсан бүх нийлүүлэгчид илгээгдэнэ
      </span>
    </div>
  );
};

const ModalButton = ({ setModalOpen }) => {
  return (
    <Button
      icon={<SendIcon className="flex h-4 w-4 items-center" />}
      variant="outlined"
      color="blue"
      onClick={() => setModalOpen(true)}
    >
      Мессеж илгээх
    </Button>
  );
};
