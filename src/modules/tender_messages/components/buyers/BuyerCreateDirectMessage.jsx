import { Button, Card } from "antd";
import { useCallback, Suspense, lazy } from "react";

import { Send as SendIcon } from "../../../../assets/icons";
import { useMessagesContext } from "../../hooks/useMessagesContext";
import BuyerDirectMessagesTable from "./BuyerDirectMessagesTable";
import CreateMessageModal from "../modals/CreateMessageModal";
import {
  useAllDirectMessages,
  useMarkAsSeen,
} from "../../hooks/useDirectMessages";

const BuyersMessageDrawer = lazy(() => import("./BuyersMessageDrawer"));

export default function BuyerCreateDirectMessage() {
  const { data, updateData } = useMessagesContext();

  const { tenderMessages = [] } = useAllDirectMessages();

  const { markAsSeen } = useMarkAsSeen();

  const handleSendClick = useCallback(
    (selectedSupplier) => {
      const selectedMessage = tenderMessages.find(
        ({ supplier }) => supplier._id === selectedSupplier._id,
      );

      markAsSeen({
        variables: {
          messageId: selectedMessage?._id,
        },

        onCompleted: () => {
          updateData({
            selectedCompany: selectedSupplier,
            selectedMessageId: selectedMessage?._id,
            modalOpen: false,
            drawerOpen: true,
          });
        },
      });
    },
    [tenderMessages, updateData, markAsSeen],
  );

  return (
    <Card
      classNames={{
        body: "p-4",
      }}
      title="Мессеж"
      extra={
        <Button
          icon={<SendIcon className="flex h-4 w-4 items-center" />}
          variant="outlined"
          color="blue"
          onClick={() => updateData({ modalOpen: true })}
        >
          Мессеж илгээх
        </Button>
      }
    >
      <BuyerDirectMessagesTable />

      <CreateMessageModal handleSendClick={handleSendClick} />

      {data.drawerOpen && (
        <Suspense fallback={null}>
          <BuyersMessageDrawer />
        </Suspense>
      )}
    </Card>
  );
}
