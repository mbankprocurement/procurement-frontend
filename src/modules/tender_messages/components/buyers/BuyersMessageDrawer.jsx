import { Drawer, Space, Flex } from "antd";
import { useCallback } from "react";
import { useParams } from "react-router-dom";

import { useMessagesContext } from "../../hooks/useMessagesContext";
import { BackButton } from "../../../common/components";
import {
  CompanyAvatar,
  CompanyNameAndCommonalty,
} from "../../../companies/components/common";
import {
  useBuyerSendMessage,
  useDirectMessages,
} from "../../hooks/useDirectMessages";
import { ChatInterface } from "../ChatInterface";
import { Empty } from "antd";
import { ChatsTextIcon } from "../../../../assets/icons";

export default function BuyersMessageDrawer() {
  const { data, updateData } = useMessagesContext();
  const { drawerOpen, selectedMessageId, selectedCompany } = data;

  const { tenderMessages: messages, loading } = useDirectMessages({
    variables: {
      messageId: selectedMessageId,
    },
    skip: !selectedMessageId,
  });

  const handleClose = () => {
    updateData({
      drawerOpen: false,
    });
  };

  const { buyerSendMessage } = useBuyerSendMessage();
  const { id: tenderId } = useParams();

  const sendMessage = useCallback(
    (msgValues) => {
      const queryVariables = {
        tenderId,
        messageId: selectedMessageId,
        receiverSupplierId: selectedCompany._id,
        ...msgValues,
      };
      buyerSendMessage({
        variables: queryVariables,
        onCompleted: (mutationResponse) => {
          const newMessage = mutationResponse.buyerSendMessage2;
          updateData({
            ...data,
            selectedMessageId: newMessage.messageId ?? newMessage._id,
          });
        },
      });
    },
    [
      buyerSendMessage,
      data,
      selectedCompany._id,
      selectedMessageId,
      tenderId,
      updateData,
    ],
  );

  const renderTitle = () => {
    return (
      <Space>
        <BackButton onClick={handleClose} />
        <Flex gap="small">
          <CompanyAvatar company={selectedCompany} />
          <CompanyNameAndCommonalty company={selectedCompany} />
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
      />
    </Drawer>
  );
}
