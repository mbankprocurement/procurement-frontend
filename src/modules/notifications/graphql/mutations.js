import { gql } from "@apollo/client";

const markAsRead = gql`
  mutation notificationMarkAsRead($_ids: [String]) {
    notificationMarkAsRead(_ids: $_ids)
  }
`;

export default {
  markAsRead,
};
