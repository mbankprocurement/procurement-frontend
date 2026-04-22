import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@apollo/client";
import { Alert } from "../../common/components";
import { mutations } from "../graphql";
import { ResetPassWord } from "../components";

export function Component() {
  const location = useLocation();
  const navigate = useNavigate();
  const [resetPasswordLinkSendMutation] = useMutation(
    mutations.RESET_PASSWORD_LINK,
  );
  const [resetPasswordMutation] = useMutation(mutations.RESET_PASSWORD);

  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");

  const checkVariables = (variables) => {
    const {
      citizenRegistrationInformation,
      firstCharacter,
      secondCharacter,
      email,
    } = variables;

    if (citizenRegistrationInformation) {
      return {
        username:
          firstCharacter +
          "-" +
          secondCharacter +
          "-" +
          citizenRegistrationInformation,
        email,
        isUser: true,
      };
    }

    return { ...variables, isUser: false };
  };

  const onFinish = (variables) => {
    if (token) {
      return resetPasswordMutation({ variables: { ...variables, token } })
        .then(() => {
          Alert.success("Таны нууц үг солигдлоо...");
          navigate("/login");
        })
        .catch((error) => {
          Alert.error(error.message);
        });
    }

    return resetPasswordLinkSendMutation({
      variables: checkVariables(variables),
    })
      .then(() => {
        Alert.success("Баталгаажуулах холбоосыг илгээлээ...");
        navigate("/login");
      })
      .catch((error) => {
        Alert.error(error.message);
      });
  };

  const updatedProps = {
    onFinish,
    token,
  };

  return <ResetPassWord {...updatedProps} />;
}
