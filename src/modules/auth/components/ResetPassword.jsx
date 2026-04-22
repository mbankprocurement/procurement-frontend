import { Link } from "react-router-dom";
import { Button, Form, Input, Select } from "antd";
import { KeyOutlined } from "@ant-design/icons";
import { useState, useRef } from "react";
import { mnAlphabets } from "../consts";
import { CustomSegmented } from "./Segmented";

export default function ResetPasswordComponent({ token, onFinish }) {
  const [form] = Form.useForm();
  const [segment, setSegment] = useState(0);
  const formRef = useRef(null);

  const renderForms = () => {
    if (token) {
      return (
        <>
          <Form.Item
            name="password"
            label="Нууц үг"
            rules={[
              {
                required: true,
                message: "Та нууц үгээ оруулж, нэвтэрнэ үү.",
              },
              {
                whitespace: true,
                message: "Тус талбар хоосон байж болохгүй.",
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
        </>
      );
    }

    if (segment === 1 && !token) {
      return (
        <Form.Item label="Регистрийн дугаар" style={{ marginBottom: "4px" }}>
          <div className="flex gap-1">
            <div className="flex w-full gap-1">
              <div className="flex gap-1">
                <Form.Item
                  name="firstCharacter"
                  rules={[
                    {
                      required: true,
                      message: "Үсгээ сонгоно уу.",
                    },
                  ]}
                >
                  <Select size="large" options={mnAlphabets} />
                </Form.Item>
                <Form.Item
                  name="secondCharacter"
                  rules={[
                    {
                      required: true,
                      message: "Үсгээ сонгоно уу.",
                    },
                  ]}
                >
                  <Select size="large" options={mnAlphabets} />
                </Form.Item>
              </div>
              <Form.Item
                name="citizenRegistrationInformation"
                style={{ display: "flex", flexDirection: "column" }}
                rules={[
                  { min: 8, message: "Регистрийн дугаараа зөв оруулна уу" },
                  { max: 8, message: "Регистрийн дугаараа зөв оруулна уу" },
                  {
                    required: true,
                    message: "Та өөрийн регистрийн дугаарыг оруулна уу",
                  },
                  {
                    pattern: /^([-]?[0-9]+)$/,
                    message: "Зөвхөн тоо оруулна уу.",
                  },
                ]}
                hasFeedback
              >
                <Input size="large" />
              </Form.Item>
            </div>
          </div>
        </Form.Item>
      );
    }

    if (segment === 0 && !token) {
      return (
        <Form.Item
          name="username"
          label="Байгууллагын регистрийн дугаар"
          rules={[
            {
              required: true,
              message: "Та байгууллагын регистрийн дугаараа оруулна уу..",
            },
            {
              whitespace: true,
              message: "Тус талбар хоосон байж болохгүй.",
            },
            {
              min: 7,
              message:
                "Байгууллагын регистер болох 7 оронтой дугаараа оруулна уу.",
            },
            {
              pattern: /^([-]?[0-9]+)$/,
              message: "Зөвхөн тоо оруулна уу.",
            },
          ]}
          hasFeedback
        >
          <Input className="h-11 rounded-lg" />
        </Form.Item>
      );
    }

    return null;
  };

  return (
    <div className="flex max-h-screen min-h-screen max-w-screen min-w-screen overflow-hidden">
      <div className="mx-auto my-auto w-100">
        <div className="flex flex-row justify-center rounded-lg">
          <div className="flex flex-row items-center justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-200">
                <KeyOutlined className="text-2xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 w-full text-center">
          <p className="text-bold-dark text-3xl font-semibold">
            Нууц үг сэргээх
          </p>
          <p className="text-base font-normal text-slate-500">
            {token
              ? "Том, жижиг үсэг, тоо, тусгай тэмдэгт агуулсан 8-аас доошгүй байна."
              : "Том, жижиг үсэг, тоо, тусгай тэмдэгт агуулсан 8-аас доошгүй байна."}
          </p>
        </div>
        {!token && (
          <CustomSegmented
            segmentValue={segment}
            handleSegmentChange={(value) => {
              setSegment(value);
              formRef.current.resetFields();
            }}
          />
        )}

        <Form
          form={form}
          ref={formRef}
          layout="vertical"
          className="mt-4 text-base font-semibold"
          onFinish={(values) => onFinish(values)}
        >
          <>
            {!token && (
              <Form.Item
                name="email"
                label="Имэйл"
                rules={[
                  {
                    required: true,
                    message: "Та имэйл хаягаа оруулж, бүртгэл үүсгэнэ үү.",
                  },

                  {
                    type: "email",
                    message: "Та имэйл ээ зөв оруулна уу.",
                  },
                ]}
                hasFeedback
              >
                <Input className="h-11 rounded-lg" />
              </Form.Item>
            )}

            {renderForms()}
          </>

          <Form.Item>
            <Button
              className="h-11 w-full rounded-lg bg-blue-600 text-white hover:bg-blue-600 hover:text-white"
              htmlType="submit"
            >
              Нууц үг сэргээх
            </Button>
          </Form.Item>
        </Form>

        <div className="mt-8">
          <p className="text-primary-gray text-center text-sm">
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
