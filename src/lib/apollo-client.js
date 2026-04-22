import { onError } from "apollo-link-error";
import {
  HttpLink,
  ApolloClient,
  InMemoryCache,
  split,
  from,
} from "@apollo/client";
import { removeTypenameFromVariables } from "@apollo/client/link/remove-typename";

import { getMainDefinition } from "@apollo/client/utilities";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";

const { VITE_API_URL, VITE_WS_NOTIFICATION_API_URL } = import.meta.env;

const removeTypenameLink = removeTypenameFromVariables();

// Create an http link:
const httpLink = new HttpLink({
  uri: `${VITE_API_URL}/procurementgraphql`,
  credentials: "include",
});

// Network error
const errorLink = onError(({ networkError }) => {
  if (networkError) {
    console.log("Disconnect ...");
  }
});

const wsLink = new GraphQLWsLink(
  createClient({
    url: `${VITE_WS_NOTIFICATION_API_URL}/subscriptions`,
    credentials: "include",
  }),
);

const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  wsLink,
  httpLink,
);

const link = from([removeTypenameLink, splitLink]);

export const client = new ApolloClient({
  cache: new InMemoryCache({
    typePolicies: {
      Company: {
        fields: {
          basicInfo: {
            merge: false,
          },
        },
      },
    },
  }),
  link: errorLink.concat(link),
});

export default client;
