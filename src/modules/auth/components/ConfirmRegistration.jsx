import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client";
import { Form, Input, Button } from "antd";
import { KeyOutlined } from "@ant-design/icons";
import { mutations } from "../graphql";
import { Alert } from "../../common/components";

export function Component() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [confirmRegistrationMutation] = useMutation(
    mutations.CONFIRM_REGISTRATION,
  );
  const [form] = Form.useForm();

  const confirmRegisteration = ({ password, confirmationPassword }) => {
    confirmRegistrationMutation({
      variables: { password, confirmationPassword, token },
    })
      .then(() => {
        Alert.success("Таны бүртгэл амжилттай үүслээ.");
        navigate("/login", { relative: "path" });
      })
      .catch((error) => {
        Alert.error(error.message);
      });
  };

  return (
    <div className="max-h-screen min-h-screen w-full overflow-hidden">
      <div className="mx-auto w-96">
        <div className="mt-24 flex flex-row justify-center rounded-lg">
          <div className="flex flex-row items-center justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-200">
                <KeyOutlined className="text-2xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 text-center">
          <p className="text-bold-dark text-3xl font-semibold leading-10">
            Нууц үг үүсгэх
          </p>
          <p className="mt-3 text-base  font-normal leading-6 text-slate-500">
            Том, жижиг үсэг, тоо, тусгай тэмдэгт агуулсан 8-аас доошгүй байна.
          </p>
        </div>
        <Form
          form={form}
          layout="vertical"
          className="mt-4 text-base font-semibold"
          onFinish={(values) => confirmRegisteration(values)}
        >
          <Form.Item
            name="password"
            label="Нууц үг"
            rules={[
              { min: 8, message: "8-с доошгүй тэмдэгт оруулна уу." },
              {
                required: true,
                message: "Нууц үгээ оруулна уу.",
              },
              {
                pattern: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[A-Za-z]).+$/,
                message: "Том, жижиг үсэг, тоо агуулсан 8-аас доошгүй тэмдэгт",
              },
            ]}
            hasFeedback
          >
            <Input.Password className="h-11 rounded-lg" />
          </Form.Item>

          <Form.Item
            name="confirmationPassword"
            label="Нууц үг баталгаажуулах"
            dependencies={["password"]}
            rules={[
              {
                required: true,
                message: "Нууц үгээ давтан оруулна уу.",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    "Нууц үгүүд хоорондоо таарахгүй байна.",
                  );
                },
              }),
            ]}
            hasFeedback
          >
            <Input.Password className="h-11 rounded-lg" />
          </Form.Item>

          <Form.Item>
            <Button
              className="h-11 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-600 hover:text-white"
              htmlType="submit"
            >
              Бүртгүүлэх
            </Button>
          </Form.Item>
        </Form>

        <div className="mt-8">
          <p className="text-center text-sm text-primary-gray">
            Та бүртгэлтэй юу?&nbsp;
            <Link to="/login" className="cursor-pointer text-blue-500">
              Нэвтрэх
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

Component.displayName = "ConfirmRegistrationPage";
