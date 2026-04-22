import { useMutation } from "@apollo/client";
import LoginPage from "../pages/Login";
import { mutations } from "../graphql";

export function Component() {
  const [loginMutation, { loading }] = useMutation(mutations.LOGIN);
  return <LoginPage loading={loading} loginMutation={loginMutation} />;
}

Component.displayName = "LoginContainer";
