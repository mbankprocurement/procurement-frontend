import { useState, useEffect, useCallback } from "react";
import { useAppContext } from "@/app/providers/AppProvider";
import { useNavigate, Link } from "react-router-dom";
import { Form } from "antd";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import Alert from "@/modules/common/components/Alert";
import LoginCarousel from "@/modules/auth/components/Carousel";
import { CustomSegmented } from "@/modules/auth/components/Segmented";

import { CompanyForm, PersonForm } from "@/modules/auth/components/LoginForms";
import { useEmailConfirmationNotification } from "@/modules/layout/UserMenu/hooks";
import { McsStarIcon } from "@/assets/icons";

export default function LoginPage({ loading, loginMutation }) {
  useEmailConfirmationNotification();

  return (
    <div className="bg-background flex min-h-screen">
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

  const handleSegmentChange = useCallback((value) => {
    setSegmentValue(value);
  }, []);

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
    <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-12 xl:px-20">
      <div className="flex w-full justify-center">
        <Link to="/">
          <img
            src="/logoV1.png"
            className="h-14 max-w-72 object-cover"
            alt="Logo"
          />
        </Link>
      </div>
      <div className="mt-14 flex w-full flex-col gap-6">
        <CustomSegmented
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
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Form.Item name="remember" noStyle valuePropName="checked">
                <Checkbox id="remember" />
              </Form.Item>
              <label htmlFor="remember" className="text-foreground text-sm">
                Нэвтрэх нэр сануулах
              </label>
            </div>
            <Link to="/reset-password" alt="forget-password">
              <span className="text-primary text-sm hover:underline">
                Нууц үг мартсан
              </span>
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
          <div className="border-border h-px flex-1 border-t" />
          <span className="text-muted-foreground text-sm">Эсвэл</span>
          <div className="border-border h-px flex-1 border-t" />
        </div>

        <MicrosoftLogin setFormDisabled={setFormDisabled} />

        <div className="flex justify-center gap-1">
          <span className="text-muted-foreground">Та бүртгэлгүй юу?</span>
          <Link className="text-primary hover:underline" to="/register">
            Бүртгүүлэх
          </Link>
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
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    const email = params.get("email");

    if (error) {
      Alert.error(getErrorMessage(error, email));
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
      disabled={loading}
      variant="outline"
      className="w-full"
    >
      <McsStarIcon data-icon="inline-start" />
      {loading ? "Түр хүлээнэ үү..." : "Дотоод хэрэглэгч нэвтрэх"}
    </Button>
  );
};

const LoginButton = ({ loading, clientReady, form }) => {
  return (
    <Form.Item noStyle shouldUpdate>
      {() => (
        <Button
          type="submit"
          className="w-full"
          disabled={
            !clientReady ||
            !form.getFieldValue("password") ||
            !form.getFieldValue("username")
          }
        >
          {loading ? "Түр хүлээнэ үү..." : "Нэвтрэх"}
        </Button>
      )}
    </Form.Item>
  );
};
