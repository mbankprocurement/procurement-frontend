import { gql } from "@apollo/client";

const buyerSendMessage = gql`
  mutation buyerSendMessage(
    $tenderId: String!
    $recipientSupplierIds: [String]
    $subject: String
    $body: String
    $attachment: TenderMessageAttachmentInput
    $messageId: String
    $targets: String
    $supplierId: String
  ) {
    buyerSendMessage(
      tenderId: $tenderId
      supplierId: $supplierId
      recipientSupplierIds: $recipientSupplierIds
      subject: $subject
      body: $body
      attachment: $attachment
      messageId: $messageId
      targets: $targets
    ) {
      _id
    }
  }
`;

const BUYER_SEND_MESSAGE = gql`
  mutation buyerSendMessage2(
    $tenderId: String!
    $messageId: String
    $body: String
    $replyToId: String
    $receiverSupplierId: String
    $attachments: [TenderMessageAttachmentInput]
  ) {
    buyerSendMessage2(
      tenderId: $tenderId
      messageId: $messageId
      body: $body
      replyToId: $replyToId
      receiverSupplierId: $receiverSupplierId
      attachments: $attachments
    ) {
      _id
      messageId
    }
  }
`;

const BUYER_SEND_TO_ALL = gql`
  mutation buyerSendToAll(
    $tenderId: String!
    $body: String
    $attachments: [TenderMessageAttachmentInput]
    $subject: String
  ) {
    buyerSendToAll(
      tenderId: $tenderId
      body: $body
      attachments: $attachments
      subject: $subject
    ) {
      _id
    }
  }
`;

const supplierSendMessage = gql`
  mutation supplierSendMessage(
    $tenderId: String!
    $subject: String!
    $body: String!
    $attachment: TenderMessageAttachmentInput
    $messageId: String
  ) {
    supplierSendMessage(
      tenderId: $tenderId
      subject: $subject
      body: $body
      attachment: $attachment
      messageId: $messageId
    ) {
      _id
    }
  }
`;

const SUPPLIER_SEND_MESSAGE = gql`
  mutation supplierSendMessage2(
    $tenderId: String!
    $body: String
    $messageId: String
    $replyToId: String
    $attachments: [TenderMessageAttachmentInput]
  ) {
    supplierSendMessage2(
      tenderId: $tenderId
      body: $body
      messageId: $messageId
      replyToId: $replyToId
      attachments: $attachments
    ) {
      _id
      messageId
    }
  }
`;

const setAsRead = gql`
  mutation setAsRead($_id: String!) {
    setAsRead(_id: $_id) {
      _id
    }
  }
`;

const setAsLiked = gql`
  mutation setAsLiked($_id: String!) {
    setAsLiked(_id: $_id) {
      _id
    }
  }
`;
const LIKE_MESSAGE = gql`
  mutation likeMessage($messageId: String!) {
    likeMessage(messageId: $messageId) {
      _id
    }
  }
`;

const MARK_AS_SEEN = gql`
  mutation markAsSeen($messageId: String) {
    markAsSeen(messageId: $messageId) {
      _id
    }
  }
`;

export default {
  buyerSendMessage,
  supplierSendMessage,
  setAsRead,
  setAsLiked,
  BUYER_SEND_MESSAGE,
  BUYER_SEND_TO_ALL,
  SUPPLIER_SEND_MESSAGE,
  LIKE_MESSAGE,
  MARK_AS_SEEN,
};
