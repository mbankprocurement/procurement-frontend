import { gql } from "@apollo/client";
import client from "@/lib/apollo-client";

export const logOut = (url = "/") => {
  client
    .mutate({
      mutation: gql`
        mutation {
          logOut
        }
      `,
    })
    .then(() => {
      window.location.href = url;
    });
};
