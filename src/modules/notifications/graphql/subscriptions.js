import { gql } from "@apollo/client";

const rangeFields = `{
  offset
  length
  style
  styleOptions
}`;

const styledTextFields = `{
  text
  ranges ${rangeFields}
}
`;

const notificationFields = `
  _id
  title ${styledTextFields}
  content ${styledTextFields}
  link
  action
  receiver
  date
  isRead
  notifType
  extraData
  createdAt
`;

const notificationSubscription = gql`
  subscription notificationInserted($userId: String) {
    notificationInserted(userId: $userId) {
      ${notificationFields}
    }
  }
`;

const notificationRead = gql`
  subscription notificationRead($userId: String) {
    notificationRead(userId: $userId)
  }
`;

export default { notificationSubscription, notificationRead };
