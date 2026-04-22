import { Drawer, Space, Flex, Empty } from "antd";
import { useCallback } from "react";
import { useParams } from "react-router-dom";

import { readFileUrl } from "../../../common/utils";
import { BackButton } from "../../../common/components";
import { TableFormatters } from "../../../common/components/EnhancedTable";
import {
  useDirectMessages,
  useSupplierSendMessage,
} from "../../hooks/useDirectMessages";
import { ChatsTextIcon } from "../../../../assets/icons";
import { ChatInterface } from "../ChatInterface";

export default function SupplierMessageDrawer({
  tenderData,
  setDrawerOpen,
  drawerOpen,
  rootMessageId,
  setRootMessageId,
}) {
  const { tenderMessages: messages, loading } = useDirectMessages({
    variables: {
      messageId: rootMessageId,
    },
    skip: !rootMessageId,
  });

  const handleClose = useCallback(() => {
    setDrawerOpen(false);
  }, [setDrawerOpen]);

  const { supplierSendMessage } = useSupplierSendMessage();

  const { id: tenderId } = useParams();

  const sendMessage = useCallback(
    (msgValues) => {
      const queryVariables = {
        tenderId,
        messageId: rootMessageId,
        ...msgValues,
      };

      supplierSendMessage({
        variables: queryVariables,
        onCompleted: (mutationResponse) => {
          const newMessage = mutationResponse.supplierSendMessage2;
          setRootMessageId(newMessage.messageId ?? newMessage._id);
        },
      });
    },
    [rootMessageId, setRootMessageId, supplierSendMessage, tenderId],
  );

  const renderTitle = () => {
    const avatarUrl = readFileUrl(tenderData?.subscriberProfile);

    return (
      <Space>
        <BackButton onClick={handleClose} />
        <Flex gap="small">
          {TableFormatters.avatar(avatarUrl)}
          <span>{tenderData?.subscriberCompanyName}</span>
        </Flex>
      </Space>
    );
  };

  return (
    <Drawer
      title={null}
      open={drawerOpen}
      closable={false}
      onClose={handleClose}
      styles={{
        body: {
          padding: 0,
        },
        header: {
          padding: 16,
        },
      }}
      width={581}
      loading={loading}
      destroyOnHidden={true}
    >
      {!messages && (
        <Empty
          className="absolute top-0  flex h-full w-full items-center justify-center"
          image={<ChatsTextIcon />}
          description="Mессеж байхгүй"
        />
      )}

      <ChatInterface
        messages={messages}
        sendMessage={sendMessage}
        renderTitle={renderTitle}
        tenderData={tenderData}
      />
    </Drawer>
  );
}
