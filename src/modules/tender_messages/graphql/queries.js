import { gql } from "@apollo/client";

const contactInfoFields = `
  addressInfo {
    city
    district
    apartment
    khoroo
  }
  ceoInfo {
    email
    name
    phoneNumber
    role
    surname
  }
  responsibleOfficersInfo {
    email
    name
    phoneNumber
    role
    surname
  }
`;

const supplierFields = `
  _id,
  ebarimtApiInformations{
    name
  }
  basicInfo {
    name
    enName
    mnName
    registrationNumber
  }
  contactInfo {
    ${contactInfoFields}
  }
  profilePicture
`;

const tenderMessageFields = `
  _id,
  tender {
    _id,
    publishDate,
    accessOfficer,
    number,
    status
  },
  senderBuyer {
    _id,
    email
  },
  senderSupplier {
    ${supplierFields}
  },
  subject,
  body,
  attachment {
    name,
    url
  },
  isRead,
  isReplySent,
  createdAt,
  updatedAt,
  targets,
  isLiked

  receiverSupplier {
    _id
    basicInfo {
    name
    }
    profilePicture
  }
  
  isSeenByAnyBuyer
  isReadByBuyers
  isSeen
`;

const suppFields = `
  _id
  basicInfo {
    name
    commonaltyKind
    gender
    otherInfo
  }
  profilePicture
  isSoleTrader
  externalInfo
  branchType
`;

const commonFields = `
  _id
  supplier {
    ${suppFields}
  }
  updatedAt
  subject
`;

const tenderMessages = gql`
  query tenderMessages($page: Int, $perPage: Int, $tenderId: String!) {
    tenderMessages(page: $page, perPage: $perPage, tenderId: $tenderId) {
      ${tenderMessageFields}
    }
  }
`;

const TENDER_MESSAGES = gql`
  query tenderMessages2($tenderId: String!) {
    tenderMessages2(tenderId: $tenderId) {
      ${tenderMessageFields}
    }
  }
`;

const tenderMessageDetail = gql`
  query tenderMessageDetail($_id : String!) {
    tenderMessageDetail(_id : $_id) {
      tenderId
      ${tenderMessageFields}

      repliedToMessage {
        _id
        body
        senderBuyer {
          _id,
          email
        },
        senderSupplier {
        ${supplierFields}
      },
    }
      relatedMessages {
        rootMessage {
          ${tenderMessageFields}
        }
        list {
          ${tenderMessageFields}
        }
      }
    }
  }
`;

const tenderSuppliers = gql`
  query tenderDetail($_id: String!) {
    tenderDetail(_id: $_id) {
      _id
      suppliers {
        _id
        basicInfo {
          name
          enName
          mnName
          registrationNumber
        }
      }
    }
  }
`;

const messagesTotalCount = gql`
  query messagesTotalCount($tenderId: String) {
    messagesTotalCount(tenderId: $tenderId)
  }
`;

const messageCommunicationCount = gql`
  query messageCommunicationCount($tenderId: String) {
    messageCommunicationCount(tenderId: $tenderId)
  }
`;

const messageFromBuyer = gql`
  query messageFromBuyer($tenderId: String) {
    messageFromBuyer(tenderId: $tenderId) {
      data {
        ${tenderMessageFields}
      }
      count
    }
  }
`;

const TENDER_MESSAGES_TO_ALL = gql`
  query tenderMessagesToAll($tenderId: String!) {
    tenderMessagesToAll(tenderId: $tenderId) {
      _id
      body
      subject
      attachments {
        name
        url
      }
      createdAt
      senderBuyer {
        _id
        email
        profilePicture
      }
    }
  }
`;

const DIRECT_TENDER_MESSAGES = gql`
  query directTenderMessages($messageId: String!) {
    directTenderMessages(messageId: $messageId ) {
      ${commonFields}
      body
      createdAt
      buyer {
        _id
      }
      senderBuyer {
        _id
      }
      senderSupplier {
        _id
      }
      isLiked
      attachment {
        name
        url
      }
      attachments {
        name
        url
      }
      isSeen
      repliedToMessage {
        _id
        body
        attachments {
          name
          url
        }
        buyer {
          _id
        }
        supplier {
          _id
        }
      }
    }
  }
`;

const ALL_DIRECT_MESSAGES = gql`
  query allDirectMessages($tenderId: String!) {
    allDirectMessages(tenderId: $tenderId) {
      ${commonFields}
      isReadByBuyers
      tenderResponseStatus
    }
  }
`;

const SUPPLIERS_ROOT_MESSAGES = gql`
  query suppliersRootMessages($tenderId: String!) {
    suppliersRootMessages(tenderId: $tenderId) {
      _id
      createdAt
      updatedAt
      subject
      subscriber {
        _id
        fullCompanyName
        profilePicture
      }
      readSupplierIds
    }
  }
`;

export default {
  tenderSuppliers,
  tenderMessages,
  messageFromBuyer,
  tenderMessageDetail,
  messagesTotalCount,
  messageCommunicationCount,
  TENDER_MESSAGES,
  TENDER_MESSAGES_TO_ALL,
  DIRECT_TENDER_MESSAGES,
  ALL_DIRECT_MESSAGES,
  SUPPLIERS_ROOT_MESSAGES,
};
