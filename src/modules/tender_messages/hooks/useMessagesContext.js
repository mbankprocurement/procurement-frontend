import { useContext } from "react";
import { createContext } from "react";

export const MessageContext = createContext({
  selectedMessageId: null,
  selectedCompany: null,
  drawerOpen: false,
  modalOpen: false,
  tenderMessagesQuery: {},
});

export const useMessagesContext = () => {
  const { data, updateData } = useContext(MessageContext);

  return {
    data,
    updateData,
  };
};
