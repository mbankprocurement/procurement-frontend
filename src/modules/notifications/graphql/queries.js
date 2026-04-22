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
  thumbnail
`;

const listParamsDef = `
  $limit: Int,
  $page: Int,
  $perPage: Int,
  $requireRead: Boolean,
  $targetType: String
`;

const listParamsValue = `
  limit: $limit,
  page: $page,
  perPage: $perPage,
  requireRead: $requireRead,
  targetType: $targetType
`;

const notifications = gql`
    query notifications(${listParamsDef}) {
        notifications(${listParamsValue}) {
            ${notificationFields}
        }
    }
`;

export const notificationCounts = gql`
  query notificationCounts($requireRead: Boolean, $targetType: String) {
    notificationCounts(requireRead: $requireRead, targetType: $targetType)
  }
`;

export default {
  notifications,
  notificationCounts,
};
