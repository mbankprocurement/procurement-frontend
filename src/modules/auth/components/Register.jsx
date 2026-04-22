import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLazyQuery, useMutation } from "@apollo/client";

import {
  Carousel,
  Segmented,
  Form,
  Select,
  Input,
  Button,
  Modal,
  message,
  Checkbox,
} from "antd";
import {
  BranchesOutlined,
  UserOutlined,
  InfoCircleTwoTone,
} from "@ant-design/icons";

import { queries, mutations } from "../graphql";
import { images, mnAlphabets, mnAlphabetsKeys } from "../consts";

import { Alert } from "../../common/components";

export function Component() {
  const navigate = useNavigate();
  const [registerMutation, { loading: saveLoading }] = useMutation(
    mutations.register,
  );

  const [form] = Form.useForm();
  const [isFoundCompany, setIsFoundCompany] = useState(false);
  const [segment, setSegment] = useState("corporate");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [agreeObj, setAgreeObj] = useState({
    policyAgreed: false,
    termsAgreed: false,
  });

  function toggleModal() {
    setIsModalOpen(!isModalOpen);
  }

  async function onOk() {
    if (agreeObj.policyAgreed && agreeObj.termsAgreed) {
      const {
        email,
        name,
        isVatPayer,
        registrationNumber,
        firstChar,
        secondChar,
      } = form.getFieldsValue();

      let fullRegistrationNumber = registrationNumber;
      let isSoleTrader = false;
      if (registrationNumber.length === 8) {
        isSoleTrader = true;
        fullRegistrationNumber = generateRegistrationNumber({
          registrationNumber,
          firstChar,
          secondChar,
        });
      }

      await registerMutation({
        variables: {
          email,
          name,
          isVatPayer,
          registrationNumber: fullRegistrationNumber,
          isUser: isSoleTrader,
        },
      })
        .then(() => {
          Alert.success("Та амжилттай бүртгүүллээ");
          navigate("/check-confirmation", { state: { email } });
        })
        .catch((error) => {
          Alert.error(error.message);
        });
      toggleModal();
    } else message.error("Та бүх нөхцөлд зөвшөөрөх шаардлагатай");
  }

  const [getCompanyNameQuery, { loading }] = useLazyQuery(queries.ebarimtData, {
    onCompleted: (data) => {
      if (!data?.ebarimtData?.name) {
        setIsFoundCompany(true);
        form.setFieldValue(
          "name",
          "Олдсонгүй, та регистрийн дугаараа шалгана уу.",
        );
      } else {
        setIsFoundCompany(false);
        form.setFieldValue("name", data?.ebarimtData?.name);
        form.setFieldValue("isVatPayer", data?.ebarimtData?.vatpayer);
      }
    },
  });
  const getCompanyName = async () => {
    const formValues = form.getFieldsValue();
    const { registrationNumber, firstChar, secondChar } = formValues;
    let fullRegistrationNumber = registrationNumber;
    let isSoleTrader = registrationNumber?.length === 8;
    if (isSoleTrader) {
      fullRegistrationNumber = generateRegistrationNumber({
        registrationNumber,
        firstChar,
        secondChar,
      });
    }
    form.validateFields(["registrationNumber"]).then(() => {
      getCompanyNameQuery({
        variables: {
          registrationNumber: fullRegistrationNumber,
        },
      });
    });
  };

  function generateRegistrationNumber({
    registrationNumber,
    firstChar,
    secondChar,
  }) {
    let result =
      mnAlphabetsKeys[firstChar] +
      mnAlphabetsKeys[secondChar] +
      registrationNumber;
    return result;
  }

  return (
    <main className="flex max-h-screen overflow-hidden">
      <div className="h-screen w-1/2 md:block">
        <Carousel
          autoplay
          effect="fade"
          className="h-screen"
          autoplaySpeed={5000}
        >
          {images.map(({ url, title, link }, index) => {
            if (index === 0) {
              return (
                <img
                  key={url}
                  alt={title}
                  src={url}
                  loading="lazy"
                  className="h-screen w-full object-left-bottom"
                />
              );
            }

            return (
              <a key={url} href={link} target="_blank" rel="noreferrer">
                <img
                  loading="lazy"
                  src={url}
                  alt={title}
                  key={url}
                  className="aspect-square h-screen w-full object-cover object-center"
                />
              </a>
            );
          })}
        </Carousel>
      </div>
      <div className="m-auto w-full max-w-[480px] rounded-lg bg-slate-100">
        <div className="w-full px-10 py-4">
          <Link to="/">
            <img src="/logoV1.png" className="w-full object-cover" alt="Logo" />
          </Link>
          <div className="h-4" />
          <Segmented
            block
            value={segment}
            onChange={(value) => {
              setSegment(value);
            }}
            options={[
              {
                label: (
                  <>
                    <BranchesOutlined /> Байгууллага
                  </>
                ),
                value: "corporate",
              },
              {
                label: (
                  <>
                    <UserOutlined /> Хувь хүн
                  </>
                ),
                value: "citizen",
              },
            ]}
          />
          <div className="h-4" />
          <Form layout="vertical" form={form} validateTrigger="onSubmit">
            <div className="flex flex-col">
              <div className="flex w-full gap-2">
                <div className="flex-1">
                  {segment === "citizen" ? (
                    <>
                      <Form.Item label="Регистрийн дугаар" required>
                        <div className="flex gap-1">
                          <div className=" w-1/4">
                            <Form.Item noStyle name="firstChar">
                              <Select size="large" options={mnAlphabets} />
                            </Form.Item>
                          </div>
                          <div className="w-1/4">
                            <Form.Item noStyle name="secondChar">
                              <Select size="large" options={mnAlphabets} />
                            </Form.Item>
                          </div>

                          <div>
                            <Form.Item
                              noStyle
                              name="registrationNumber"
                              rules={[
                                {
                                  min: 8,
                                  message: "Регистрийн дугаараа зөв оруулна уу",
                                },
                                {
                                  max: 8,
                                  message: "Регистрийн дугаараа зөв оруулна уу",
                                },
                                {
                                  required: true,
                                  message:
                                    "Та өөрийн регистрийн дугаарыг оруулна уу",
                                },
                                {
                                  pattern: /^([-]?[0-9]+)$/,
                                  message: "Зөвхөн тоо оруулна уу.",
                                },
                              ]}
                              hasFeedback
                            >
                              <Input
                                placeholder="УХ***10"
                                size="large"
                                maxLength={10}
                                disabled={loading}
                              />
                            </Form.Item>
                          </div>
                        </div>
                      </Form.Item>
                    </>
                  ) : (
                    <Form.Item
                      name="registrationNumber"
                      label="Байгууллагын регистрийн дугаар"
                      rules={[
                        {
                          required: true,
                          message:
                            "Та байгууллагын регистрийн дугаараа оруулна уу.",
                        },
                        {
                          min: 7,
                          message: "7 оронтой регистрийн дугаараа оруулна уу.",
                        },
                        {
                          pattern: /^([-]?[0-9]+)$/,
                          message: "Зөвхөн тоо оруулна уу.",
                        },
                      ]}
                    >
                      <Input
                        placeholder="123***7"
                        size="large"
                        maxLength={7}
                        disabled={loading}
                      />
                    </Form.Item>
                  )}
                </div>

                <div>
                  <Form.Item label="&nbsp;">
                    <Button
                      size="large"
                      className="rounded-lg bg-secondary-blue text-white"
                      onClick={getCompanyName}
                      loading={loading}
                    >
                      Шалгах
                    </Button>
                  </Form.Item>
                </div>
              </div>
            </div>

            <div className="h-2" />

            {segment === "citizen" ? (
              <Form.Item
                name="name"
                label="Нэр"
                rules={[
                  {
                    required: true,
                    message:
                      "Та байгууллагын регистрийн дугаараа зөв оруулж шалган уу.",
                  },
                ]}
              >
                <Input disabled size="large" />
              </Form.Item>
            ) : (
              <Form.Item
                name="name"
                label="Байгууллагын нэр"
                rules={[
                  {
                    required: true,
                    message:
                      "Та байгууллагын регистрийн дугаараа зөв оруулж шалган уу.",
                  },
                ]}
              >
                <Input disabled size="large" />
              </Form.Item>
            )}

            <Form.Item name="isVatPayer" noStyle>
              <Input className="hidden" />
            </Form.Item>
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
                  message: "Та имэйлээ зөв оруулсан эсэхээ шалгана уу.",
                },
              ]}
              hasFeedback
            >
              <Input size="large" />
            </Form.Item>

            <div className="h-2" />
            <Button
              onClick={() => {
                if (isFoundCompany) {
                  return message.error("Та регистрийн дугаараа шалгана уу.");
                }
                form.validateFields().then(() => {
                  toggleModal();
                });
              }}
              size="large"
              type="primary"
              className="w-full bg-secondary-blue"
            >
              Бүртгүүлэх
            </Button>
            <Modal
              title={
                <InfoCircleTwoTone className="text-2xl text-secondary-blue" />
              }
              open={isModalOpen}
              footer={null}
              className=""
              // confirmLoading={confirmLoading}
              onCancel={toggleModal}
              centered={true}
            >
              <div>
                <h2 className="text-lg font-bold">Баталгаажуулалт</h2>
                <p className="block text-sm leading-5 text-secondary-gray">
                  Та М-Си-Эс Группийн нийлүүлэгчийн порталд бүртгүүлэхээр хандаж
                  байна. Та &nbsp;
                  <Link
                    to="/policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-blue"
                  >
                    бодлого, журам, нууцлалын мэдэгдэлтэй
                  </Link>
                  &nbsp; сайтар уншиж танилцаад зөвшөөрсний үндсэн дээр
                  нэвтрэхийг зөвлөж байна.​
                </p>
                <div className="h-5" />
                <div className="text-primary-black flex flex-col">
                  <Checkbox
                    className=""
                    onChange={(e) => {
                      setAgreeObj({
                        ...agreeObj,
                        policyAgreed: e.target.checked,
                      });
                    }}
                  >
                    <span className="inline">
                      Би үйлчилгээний нөхцөлийг зөвшөөрч байна.
                    </span>
                  </Checkbox>
                  <div className="mt-4" />
                  <Checkbox
                    className="m-0"
                    onChange={(e) =>
                      setAgreeObj({
                        ...agreeObj,
                        termsAgreed: e.target.checked,
                      })
                    }
                  >
                    <span>Үнэн зөв хүчин төгөлдөр мэдээлэл оруулсан.</span>
                  </Checkbox>
                </div>
                <div className="mt-8 flex gap-4">
                  <Button
                    type="default"
                    size="large"
                    className="flex-1"
                    onClick={toggleModal}
                  >
                    Болих
                  </Button>
                  <Button
                    type="primary"
                    size="large"
                    className="flex-1 bg-secondary-blue"
                    onClick={onOk}
                    loading={saveLoading}
                  >
                    Бүртгүүлэх
                  </Button>
                </div>
              </div>
            </Modal>
          </Form>

          <div className="h-8" />
          <div className="text-center">
            <p className="text-sm text-primary-gray">
              Та бүртгэлтэй юу? &nbsp;
              <Link to="/login" className="text-secondary-blue no-underline">
                Нэвтрэх
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

Component.displayName = "Register_Page";
