import { useMutation, useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

import { mutations, queries } from "../graphql";

export const useAllDirectMessages = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.ALL_DIRECT_MESSAGES, {
    variables: {
      tenderId,
    },
  });

  return {
    tenderMessages: data?.allDirectMessages,
    loading,
    error,
  };
};

export const useDirectMessages = (queryOptions) => {
  const {
    data = {},
    loading,
    error,
  } = useQuery(queries.DIRECT_TENDER_MESSAGES, queryOptions);

  return {
    tenderMessages: data.directTenderMessages,
    loading,
    error,
  };
};

export const useBuyerSendMessage = () => {
  const { id: tenderId } = useParams();

  const [buyerSendMessage, { loading, error }] = useMutation(
    mutations.BUYER_SEND_MESSAGE,
    {
      refetchQueries: (mutationResponse) => {
        const newMessage = mutationResponse.data?.buyerSendMessage2;
        return [
          {
            query: queries.ALL_DIRECT_MESSAGES,
            variables: {
              tenderId,
            },
          },
          {
            query: queries.DIRECT_TENDER_MESSAGES,
            variables: {
              messageId: newMessage.messageId ?? newMessage._id,
            },
          },
        ];
      },
    },
  );

  return {
    buyerSendMessage,
    loading,
    error,
  };
};

export const useSupplierSendMessage = () => {
  const { id: tenderId } = useParams();

  const [supplierSendMessage, { loading, error }] = useMutation(
    mutations.SUPPLIER_SEND_MESSAGE,
    {
      refetchQueries: (mutationResponse) => {
        const newMessage = mutationResponse.data?.supplierSendMessage2;

        return [
          {
            query: queries.SUPPLIERS_ROOT_MESSAGES,
            variables: {
              tenderId,
            },
          },
          {
            query: queries.DIRECT_TENDER_MESSAGES,
            variables: {
              messageId: newMessage.messageId ?? newMessage._id,
            },
          },
        ];
      },
    },
  );

  return {
    supplierSendMessage,
    loading,
    error,
  };
};

export const useLikeMessage = () => {
  const [likeMessage] = useMutation(mutations.LIKE_MESSAGE, {
    refetchQueries: ["directTenderMessages"],
  });

  return {
    likeMessage,
  };
};

export const useSuppliersRootMessages = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.SUPPLIERS_ROOT_MESSAGES, {
    variables: {
      tenderId,
    },
  });

  return {
    rootMessages: data?.suppliersRootMessages,
    loading,
    error,
  };
};

export const useMarkAsSeen = () => {
  const [markAsSeen] = useMutation(mutations.MARK_AS_SEEN, {
    refetchQueries: [queries.ALL_DIRECT_MESSAGES, "pendingTenderMessagesCount"],
  });

  return {
    markAsSeen,
  };
};

export const useToAllMessages = () => {
  const { id: tenderId } = useParams();

  const { data, loading, error } = useQuery(queries.TENDER_MESSAGES_TO_ALL, {
    variables: {
      tenderId,
    },
  });

  return {
    messages: data?.tenderMessagesToAll,
    loading,
    error,
  };
};

export const useSendToAllMessage = () => {
  const [sendToAllMessage, { loading }] = useMutation(
    mutations.BUYER_SEND_TO_ALL,
    {
      refetchQueries: [queries.TENDER_MESSAGES_TO_ALL],
    },
  );

  return {
    sendToAllMessage,
    loading,
  };
};
