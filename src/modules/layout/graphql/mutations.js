import { gql } from "@apollo/client";

export const USER_CHANGE_PASSWORD = gql`
  mutation userChangePassword($newPassword: String!) {
    userChangePassword(newPassword: $newPassword) {
      _id
    }
  }
`;
