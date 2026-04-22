import { useRef } from "react";
import { Form, Input, Button, App } from "antd";

import { EditIconLinear } from "@/assets/icons";
import { cn } from "@/lib/utils";
import EmailChangeBanner from "./EmailChangeBanner";
import TokenExpiryTooltip from "./TokenExpiryTooltip";
import {
  useEmailChangeMutation,
  usePasswordChangeMutation,
} from "@/modules/layout/UserMenu/hooks";
import { useEmailChangeStatus } from "@/modules/layout/UserMenu/hooks";

export default function UserProfileForm({
  form,
  initialValues,
  isEmailEditing,
  setIsEmailEditing,
  isPasswordEditing,
  setIsPasswordEditing,
  currentUser,
}) {
  const { message } = App.useApp();
  const emailInputRef = useRef(null);
  const { mutate: requestEmailChange, loading: emailChangeLoading } =
    useEmailChangeMutation();
  const { mutate: changePassword, loading: changePasswordLoading } =
    usePasswordChangeMutation();

  const { emailChangeStatus } = useEmailChangeStatus();

  const toggleEmailEditing = () => {
    setIsEmailEditing(!isEmailEditing);
  };

  const togglePasswordEditing = () => {
    setIsPasswordEditing(!isPasswordEditing);
  };

  const handleChangeEmail = (values) => {
    requestEmailChange({
      email: values.email,
      onSuccess: () => {
        toggleEmailEditing();
        message.success("Амжилттай");
      },
      onError: (error) => {
        message.error(error.message);
      },
    });
  };

  const handleChangePassword = (values) => {
    changePassword({
      newPassword: values.password,
      onSuccess: () => {
        togglePasswordEditing();
        message.success("Амжилттай");
      },
      onError: (error) => {
        message.error(error.message);
      },
    });
  };

  const handleCancel = () => {
    form.resetFields();
    setIsEmailEditing(false);
    setIsPasswordEditing(false);
  };

  const handleSubmit = (values) => {
    if (isEmailEditing) {
      return handleChangeEmail(values);
    }
    handleChangePassword(values);
  };

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={handleSubmit}
      initialValues={initialValues}
    >
      {currentUser.isSupplier && (
        <Form.Item
          name="username"
          label={<span className="text-[#11111199]">Нэвтрэх нэр</span>}
        >
          <Input disabled />
        </Form.Item>
      )}

      {emailChangeStatus.isPending && (
        <EmailChangeBanner updatedEmail={emailChangeStatus.updatedEmail} />
      )}

      <Form.Item label={<span className="text-[#11111199]">Имэйл</span>}>
        <div className="flex w-full gap-4">
          <Form.Item
            noStyle
            name="email"
            rules={[
              {
                type: "email",
                message: "Буруу имэйл хаяг!",
              },
              {
                required: true,
                message: "Имэйл хаягаа оруулна уу!!",
              },
            ]}
            hasFeedback={isEmailEditing}
          >
            <Input
              ref={emailInputRef}
              disabled={!isEmailEditing}
              suffix={
                !isEmailEditing && (
                  <TokenExpiryTooltip status={emailChangeStatus} />
                )
              }
            />
          </Form.Item>

          {currentUser.isSupplier && !isEmailEditing && (
            <div className="min-w-[153px] flex-1">
              <Button
                className="w-full"
                icon={<EditIconLinear />}
                onClick={toggleEmailEditing}
                disabled={isPasswordEditing}
              >
                Имэйл солих
              </Button>
            </div>
          )}
        </div>
      </Form.Item>

      {!isPasswordEditing && currentUser.isSupplier && (
        <Form.Item label={<span className="text-[#11111199]">Нууц үг</span>}>
          <div className="flex w-full gap-4">
            <Input
              placeholder="********"
              type="password"
              disabled={!isPasswordEditing}
            />

            {!isPasswordEditing && (
              <div className="min-w-[153px] flex-1">
                <Button
                  className="w-full"
                  icon={<EditIconLinear />}
                  disabled={isEmailEditing}
                  onClick={togglePasswordEditing}
                >
                  Нууц үг солих
                </Button>
              </div>
            )}
          </div>
        </Form.Item>
      )}

      {isPasswordEditing && (
        <>
          <Form.Item
            label="Шинэ нууц үг"
            name="password"
            rules={[
              { min: 8, message: "8-с доошгүй тэмдэгт оруулна уу." },
              {
                required: true,
                message: "Та нууц үг оруулна уу.",
              },
              {
                whitespace: true,
                message: "Тус талбар хоосон байж болохгүй.",
              },
              {
                pattern: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[A-Za-z]).+$/,
                message: "Том, жижиг үсэг, тоо агуулсан 8-аас доошгүй тэмдэгт",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Шинэ нууц үг оруулах" type="password" />
          </Form.Item>
          <Form.Item
            label="Нууц үгээ дахин оруулна уу"
            name="confirm"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { min: 8, message: "8-с доошгүй тэмдэгт оруулна уу." },
              {
                required: true,
                message: "Нууц үгээ давтан оруулна уу.",
              },
              {
                pattern: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[A-Za-z]).+$/,
                message: "Том, жижиг үсэг, тоо агуулсан 8-аас доошгүй тэмдэгт",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Нууц үгнүүд хоорондоо таарахгүй байна."),
                  );
                },
              }),
            ]}
          >
            <Input placeholder="Шинэ нууц үг баталгаажуулах" type="password" />
          </Form.Item>
        </>
      )}

      <div
        className={cn(
          "mt-6 flex justify-end gap-2.5",
          isEmailEditing || isPasswordEditing ? "visible" : "invisible",
        )}
      >
        <Button
          className="w-[153px]"
          variant="outlined"
          color="danger"
          onClick={handleCancel}
        >
          Цуцлах
        </Button>
        <Button
          className="w-[153px]"
          type="primary"
          htmlType="submit"
          loading={emailChangeLoading || changePasswordLoading}
        >
          Хадгалах
        </Button>
      </div>
    </Form>
  );
}
