import { ApolloProvider } from "@apollo/client";
import client from "@/lib/apollo-client";

import AntdProvider from "./AntdProvider";
import { AppProvider } from "./AppProvider";
import CurrentUserProvider from "@/modules/auth/providers/CurrentUserProvider";

export default function AppProviders({ children }) {
  return (
    <ApolloProvider client={client}>
      <AntdProvider>
        <AppProvider>
          <CurrentUserProvider>{children}</CurrentUserProvider>
        </AppProvider>
      </AntdProvider>
    </ApolloProvider>
  );
}
