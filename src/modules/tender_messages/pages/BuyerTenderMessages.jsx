import { useState } from "react";
import { Space } from "antd";

import { MessageContext } from "../hooks/useMessagesContext";
import BuyerCreateDirectMessage from "../components/buyers/BuyerCreateDirectMessage";
import BuyerCreateAllMessage from "../components/buyers/BuyerCreateAllMessage";

export default function BuyerTenderMessages() {
  const [data, setData] = useState({});

  const updateData = (newData) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <MessageContext.Provider
      value={{
        data,
        updateData,
      }}
    >
      <Space size={24} direction="vertical" className="w-full">
        <BuyerCreateDirectMessage />
        <BuyerCreateAllMessage />
      </Space>
    </MessageContext.Provider>
  );
}
