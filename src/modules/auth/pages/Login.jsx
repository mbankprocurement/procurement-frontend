import { useState, useEffect, useCallback } from "react";
import { useAppContext } from "@/app/providers/AppProvider";
import { useNavigate, Link } from "react-router-dom";
import { Button, Checkbox, Form } from "antd";

import Alert from "../../common/components/Alert";
import LoginCarousel from "../components/Carousel";
import LoginSegmented from "../components/Segmented";

import { CompanyForm, PersonForm } from "../components/LoginForms";
import { useEmailConfirmationNotification } from "@/modules/layout/UserMenu/hooks";
import { McsStarIcon } from "../../../assets/icons";

export default function LoginPage({ loading, loginMutation }) {
  // Handle email confirmation notifications from URL params
  useEmailConfirmationNotification();

  return (
    <div className="flex bg-white">
      <LoginCarousel />
      <LoginForm loading={loading} loginMutation={loginMutation} />
    </div>
  );
}

const LoginForm = ({ loading, loginMutation }) => {
  const [segmentValue, setSegmentValue] = useState(0);
  const { setCurrentUser } = useAppContext();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [clientReady, setClientReady] = useState(false);
  const [formDisabled, setFormDisabled] = useState(false);

  const initialValues = {
    username: localStorage.getItem("username"),
  };

  const handleSegmentChange = useCallback(
    (value) => {
      setSegmentValue(value);
    },
    [setSegmentValue],
  );

  useEffect(() => {
    setClientReady(true);
    form.resetFields();
  }, [segmentValue, form]);

  const handleRemember = (values) => {
    if (values.remember) {
      localStorage.setItem("username", values.username);
    } else {
      localStorage.removeItem("username");
    }
  };

  const handleFinish = async (values) => {
    try {
      const result = await loginMutation({
        variables: {
          input: {
            username: values.username,
            password: values.password,
          },
        },
      });
      setCurrentUser(result.data.login.user);
      Alert.success("Амжилттай нэвтэрлээ");
      handleRemember(values);

      navigate("/buyer-dashboard");
    } catch (error) {
      Alert.error(error.message);
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-between px-10 pt-[160px] 2xl:px-20">
      <div className="w-full bg-white">
        <div className="flex w-full justify-center">
          <Link to="/">
            <img
              src="/logoV1.png"
              className="h-14 max-w-[288px] object-cover"
              alt="Logo"
            />
          </Link>
        </div>
        <div className="mt-14 flex w-full flex-col gap-6">
          <LoginSegmented
            segmentValue={segmentValue}
            handleSegmentChange={handleSegmentChange}
          />
          <Form
            layout="vertical"
            name="login"
            onFinish={handleFinish}
            autoComplete="off"
            form={form}
            validateMessages={{
              required: "${label} оруулна уу!",
            }}
            clearOnDestroy={true}
            initialValues={initialValues}
            validateTrigger="onFinish"
            disabled={formDisabled}
          >
            {segmentValue === 0 ? <CompanyForm /> : <PersonForm />}
            <div className="mt-4 flex justify-between">
              <div className="flex gap-1">
                <Form.Item name="remember" noStyle valuePropName="checked">
                  <Checkbox>
                    <span className="text-[#202020]">Нэвтрэх нэр сануулах</span>
                  </Checkbox>
                </Form.Item>
              </div>
              <Link to="/reset-password" alt="forget-password">
                <span className="text-secondary-blue">Нууц үг мартсан</span>
              </Link>
            </div>
            <div className="mt-4">
              <LoginButton
                form={form}
                segmentValue={segmentValue}
                clientReady={clientReady}
                loading={loading}
              />
            </div>
          </Form>

          <div className="flex w-full items-center gap-2">
            <div className="flex-1 border border-t-0" />
            <span className="text-[#717680]">Эсвэл</span>
            <div className="flex-1 border border-t-0 border-[#E9EAEB]" />
          </div>

          <MicrosoftLogin setFormDisabled={setFormDisabled} />

          <div className="flex justify-center">
            <span className="text-[#838383]">Та бүртгэлгүй юу?</span>
            <Link className="text-secondary-blue no-underline" to="/register">
              &nbsp;Бүртгүүлэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const MicrosoftLogin = ({ setFormDisabled }) => {
  const [loading, setLoading] = useState(false);

  const getErrorMessage = useCallback((errorCode, email) => {
    switch (errorCode) {
      case "USER_NOT_FOUND":
        return `${email} хаягтай хэрэглэгч олдсонгүй... Админтай холбогдоно уу.`;
      case "AUTH_FAILED":
        return "Нэвтрэх явцад алдаа гарлаа. Дахин оролдоно уу.";
      default:
        return null;
    }
  }, []);

  useEffect(() => {
    // On page load, check the URL for an 'error' parameter
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    const email = params.get("email");

    if (error) {
      Alert.error(getErrorMessage(error, email));

      // Remove the error from the URL bar
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [getErrorMessage]);

  const { VITE_API_MICROSOFT_AUTH_URL } = import.meta.env;

  const handleLoginClick = () => {
    setLoading(true);
    setFormDisabled(true);

    window.location.href = VITE_API_MICROSOFT_AUTH_URL;
  };

  return (
    <Button
      onClick={handleLoginClick}
      loading={loading}
      disabled={loading}
      icon={<McsStarIcon className="flex items-center" />}
    >
      {`${loading ? "Түр хүлээнэ үү..." : "Дотоод хэрэглэгч нэвтрэх"} `}
    </Button>
  );
};

const LoginButton = ({ loading, clientReady, form }) => {
  return (
    <Form.Item noStyle shouldUpdate>
      {() => (
        <Button
          type="primary"
          block
          htmlType="submit"
          loading={loading}
          disabled={
            !clientReady ||
            !form.getFieldValue("password") ||
            !form.getFieldValue("username")
          }
        >
          Нэвтрэх
        </Button>
      )}
    </Form.Item>
  );
};
