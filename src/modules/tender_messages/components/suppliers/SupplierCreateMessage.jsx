import { Button, Card } from "antd";
import { useState, useCallback } from "react";

import { Send as SendIcon } from "../../../../assets/icons/index";
import SupplierDirectMessagesTable from "./SupplierDirectMessagesTable";
import SupplierMessageDrawer from "./SupplierMessageDrawer";
import {
  useMarkAsSeen,
  useSuppliersRootMessages,
} from "../../hooks/useDirectMessages";

export default function SupplierCreateMessage({ tenderData }) {
  const [rootMessageId, setRootMessageId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { rootMessages } = useSuppliersRootMessages();
  const { markAsSeen } = useMarkAsSeen();

  const handleCreateMessage = useCallback(() => {
    const rootMessage = rootMessages?.[0];
    setRootMessageId(rootMessage?._id);

    markAsSeen({
      variables: {
        messageId: rootMessage?._id,
      },
      onCompleted: () => {
        setDrawerOpen(true);
      },
    });
  }, [markAsSeen, rootMessages]);

  return (
    <Card
      styles={{
        body: {
          padding: 16,
        },
      }}
      title="Мессеж"
      extra={
        <Button
          icon={<SendIcon className="flex h-4 w-4 items-center" />}
          variant="outlined"
          color="blue"
          onClick={handleCreateMessage}
        >
          Мессеж илгээх
        </Button>
      }
    >
      <SupplierDirectMessagesTable
        setRootMessageId={setRootMessageId}
        setDrawerOpen={setDrawerOpen}
      />
      <SupplierMessageDrawer
        drawerOpen={drawerOpen}
        rootMessageId={rootMessageId}
        setRootMessageId={setRootMessageId}
        setDrawerOpen={setDrawerOpen}
        tenderData={tenderData}
      />
    </Card>
  );
}
