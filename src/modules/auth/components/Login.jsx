import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client";
import { Carousel, Form, Input, Checkbox, Button, Segmented } from "antd";

import { mutations } from "../graphql";
import { images } from "../consts";
import { Alert } from "../../common/components";
import {
  AngleLeft,
  AngleRight,
  BuildingsIcon,
  BuildingsIconFilled,
  UserIcon,
  UserIconFilled,
} from "../../../assets/icons";
import { cn } from "../../../lib/utils";
import { requiredRules } from "../../companies/components/registration/components/FormRules";
import { useAppContext } from "@/app/providers/AppProvider";

export function Component() {
  return (
    <main className="flex bg-white">
      <LoginCarousel />
      <LoginForm />
    </main>
  );
}

const LoginForm = () => {
  const [segmentValue, setSegmentValue] = useState(0);
  const [loginMutation, { loading }] = useMutation(mutations.LOGIN);
  const { setCurrentUser } = useAppContext();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [clientReady, setClientReady] = useState(false);

  useEffect(() => {
    setClientReady(true);
  }, []);

  const handleFinish = async (values) => {
    try {
      const result = await loginMutation({
        variables: {
          input: {
            ...values,
          },
        },
      });
      setCurrentUser(result.data.login.user);
      Alert.success("Амжилттай нэвтэрлээ");
      navigate("/buyer-dashboard");
    } catch (error) {
      Alert.error(error.message);
    }
  };

  return (
    <div className="flex w-full flex-col justify-between px-20 pt-[160px]">
      <div className="w-full bg-white">
        <div className="flex w-full justify-center">
          <Link to="/">
            <img
              src="/logoV1.png"
              className="h-14 w-[288px] object-cover"
              alt="Logo"
            />
          </Link>
        </div>
        <div className="mt-14 flex w-full flex-col gap-6">
          <LoginSegmented
            segmentValue={segmentValue}
            setSegmentValue={setSegmentValue}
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
          >
            {segmentValue === 0 ? <CompanyForm /> : <PersonForm />}
            <div className="mt-4 flex justify-between">
              <div className="flex gap-1">
                <Checkbox />
                <span className="text-[#202020]">Нэвтрэх нэр сануулах</span>
              </div>
              <Link to="/reset-password" alt="forget-password">
                <span className="text-secondary-blue">Нууц үг мартсан</span>
              </Link>
            </div>
            <div className="mt-4">
              <Form.Item noStyle shouldUpdate>
                {() => (
                  <Button
                    type="primary"
                    block
                    htmlType="submit"
                    loading={loading}
                    disabled={
                      !clientReady ||
                      !form.isFieldsTouched(true) ||
                      !!form
                        .getFieldsError()
                        .filter(({ errors }) => errors.length).length
                    }
                  >
                    Нэвтрэх
                  </Button>
                )}
              </Form.Item>
            </div>
          </Form>

          <div className="flex justify-center text-sm tracking-[0%]">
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

const PersonForm = () => {
  return (
    <>
      <Form.Item
        label="Имэйл хаяг"
        rules={[
          requiredRules,
          {
            type: "email",
            message: "Имэйл хаяг буруу байна",
          },
        ]}
        name="username"
        hasFeedback
      >
        <Input placeholder="user@example.com" />
      </Form.Item>
      <Form.Item label="Нууц үг" rules={[requiredRules]} name="password">
        <Input.Password placeholder="********" type="password" />
      </Form.Item>
    </>
  );
};

const CompanyForm = () => {
  return (
    <>
      <Form.Item
        label="Регистрийн дугаар"
        hasFeedback
        rules={[
          requiredRules,
          {
            len: 7,
            message: "Регистрийн дугаар 7 оронтой байх ёстой",
          },
          {
            pattern: /^[0-9]/,
            message: "Регистрийн дугаар тоо байх ёстой",
          },
        ]}
        name="username"
        tooltip="Байгууллага бол 7 оронтой регистрийн дугаар"
      >
        <Input placeholder="0000000" />
      </Form.Item>
      <Form.Item
        label="Нууц үг"
        rules={[requiredRules]}
        name="password"
        hasFeedback
      >
        <Input.Password placeholder="********" type="password" />
      </Form.Item>
    </>
  );
};

const LoginSegmented = ({ segmentValue, setSegmentValue }) => {
  return (
    <div className="flex flex-1">
      <Segmented
        className="w-full p-0"
        block
        onChange={(value) => {
          setSegmentValue(value);
        }}
        options={[
          {
            label: (
              <div className="flex items-center justify-center gap-1">
                {segmentValue === 0 ? (
                  <BuildingsIconFilled className="h-5 w-5 text-white" />
                ) : (
                  <BuildingsIcon className="h-5 w-5" />
                )}
                <span>Байгууллага</span>
              </div>
            ),
            value: 0,
            className: cn(
              "bg-white rounded-tl-lg rounded-bl-lg rounded-br-none rounded-tr-none text-[#111111B2] border border-r-none",
              segmentValue === 0 &&
                "bg-secondary-blue text-white border-secondary-blue",
            ),
          },
          {
            label: (
              <div className="flex items-center justify-center gap-1">
                {segmentValue === 1 ? (
                  <UserIconFilled className="h-5 w-5 text-white" />
                ) : (
                  <UserIcon className="h-5 w-5" />
                )}
                <span>Хувь хүн</span>
              </div>
            ),
            value: 1,
            className: cn(
              "bg-white rounded-tr-lg rounded-br-lg rounded-tl-none rounded-bl-none text-[#111111B2] border border-l-none",
              segmentValue === 1 &&
                "bg-secondary-blue text-white border-secondary-blue",
            ),
          },
        ]}
      />
    </div>
  );
};

const LoginCarousel = () => {
  const carouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleBeforeChange = (_, next) => {
    setActiveSlide(next);
  };

  const next = () => {
    carouselRef.current.next();
  };

  const prev = () => {
    carouselRef.current.prev();
  };

  return (
    <div className="relative inset-0 hidden h-[calc(100vh-12px)] w-[70%] p-3 md:block">
      <Carousel
        ref={carouselRef}
        effect="fade"
        autoplaySpeed={5000}
        autoplay
        dots={false}
        beforeChange={handleBeforeChange}
      >
        {images.map(({ url, title }) => {
          return (
            <img
              src={url}
              alt={title}
              key={url}
              loading="lazy"
              className="z-0 h-[calc(100vh-24px)] w-full rounded-2xl object-cover"
            />
          );
        })}
      </Carousel>
      <div className="absolute bottom-0 left-3 z-0 w-[calc(100%-24px)] p-8">
        <div className="flex w-full justify-between">
          <div className="self-end">
            <div className="flex gap-2">
              {images.map((_, index) => {
                return (
                  <div
                    key={index}
                    onClick={() => carouselRef.current?.goTo(index)}
                    className={cn(
                      "h-2 w-2 cursor-pointer rounded-full bg-[#FFFFFF66] backdrop-blur-sm transition-all duration-300",
                      activeSlide === index &&
                        "w-[30px] rounded-[99px] bg-white",
                    )}
                  ></div>
                );
              })}
            </div>
          </div>
          <div className="flex gap-4" role="presentation">
            <div
              role="button"
              className="z-0 flex h-10 w-10 cursor-pointer gap-4 rounded-lg border-[0.5px] border-[#FFFFFF80] bg-[#FFFFFF33] p-2
              text-white backdrop-blur-sm hover:bg-[#FFFFFF59]"
              onClick={prev}
            >
              <AngleLeft className="h-6 w-6" />
            </div>
            <div
              role="button"
              className="z-0 flex h-10 w-10 cursor-pointer gap-4 rounded-lg border-[0.5px] border-[#FFFFFF80] bg-[#FFFFFF33] p-2 text-white backdrop-blur-sm hover:bg-[#FFFFFF59]"
              onClick={next}
            >
              <AngleRight className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Component.displayName = "LoginPage";
