import { useQuery, useMutation } from "@apollo/client";
import { Row, Col, Button, Divider, Form, Modal, Input } from "antd";
import { mutations, queries } from "../graphql";
import { Loading, Alert as CustomAlert } from "../../common/components";
import { useState, useRef, useEffect } from "react";

export function Component() {
  const { data, loading, error } = useQuery(queries.supplierTenderRecords);
  const [isOpen, setIsOpen] = useState(false);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return null;
  }

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flex w-full flex-col items-stretch gap-4 md:flex-row">
      <div className="w-full rounded-lg bg-white py-6 md:w-1/2">
        <Row>
          <Col span={11}>
            <div className="mb-3 flex items-center justify-center gap-x-4">
              <MegaRing />
              <span className="text-muted-foreground">
                Идэвхтэй худалдан авалт
              </span>
            </div>
            <h4 className="m-0 p-0 text-center text-[24px] font-semibold lg:text-[60px] lg:leading-[70px]">
              {data.supplierTenderRecords.activeTendersCount}
            </h4>
          </Col>
          <Col span={2}>
            <div className="flex h-full w-full justify-center">
              <Divider type="vertical" className="h-full bg-[#D9D9D9]" />
            </div>
          </Col>
          <Col span={11}>
            <div className="mb-3 flex items-center justify-center gap-x-4">
              <HeartRate />
              <span className="text-muted-foreground">Миний бүртгүүлсэн</span>
            </div>
            <h4 className="m-0 p-0 text-center text-[24px] font-semibold lg:text-[60px] lg:leading-[70px]">
              {data.supplierTenderRecords.participatedTendersCount}
            </h4>
          </Col>
        </Row>
      </div>
      <div className="relative z-0 max-h-[200px] w-full flex-1 rounded-lg bg-[url('/images/mbank/visual_6.jpeg')] bg-cover bg-center md:w-1/2">
        <div className="absolute inset-0 rounded-lg bg-[#2D2F34] opacity-50"></div>
        <div className="relative z-50 flex justify-between px-6 py-9 text-white">
          <div>
            <h1 className="p-0 text-xl font-bold">
              Хүүгээ биш үндсэн бизнесээ өсгө
            </h1>
            <Button
              onClick={toggleModal}
              size="large"
              className="mt-4 border border-[#21CDA8] bg-[#21CDA8] font-medium text-[#333333] hover:border-[#1DA88A] hover:bg-[#1DA88A] hover:text-black"
            >
              Зээлийн хүсэлт илгээх
            </Button>
          </div>
          <div className="relative z-50 flex h-10 justify-end self-center text-white">
            <a
              href="https://www.facebook.com/groups/806829624634499"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/mbank/m-logo.png"
                className="z-50 object-contain"
                alt="M Logo"
              />
            </a>
          </div>
        </div>
      </div>
      <InfoModal
        open={isOpen}
        toggleModal={toggleModal}
        setIsOpen={setIsOpen}
      />
    </div>
  );
}

const InfoModal = ({ open, toggleModal, setIsOpen }) => {
  return (
    <>
      <Modal
        open={open}
        className="pointer-events-auto w-full lg:w-[840px]"
        modalRender={() => (
          <LoanModal toggleModal={toggleModal} setIsOpen={setIsOpen} />
        )}
        keyboard={true}
      />
    </>
  );
};

export function useMaskCloser(ref, setIsOpen, _ref = null) {
  useEffect(() => {
    function handleClickOutside(event) {
      if (_ref?.current && _ref?.current.contains(event.target)) {
        return;
      }

      if (ref.current && !ref.current.contains(event.target)) {
        return setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        return setIsOpen(false);
      }
    }

    // Bind the event listener
    document.addEventListener("mouseup", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);
}

const NumericInput = (props) => {
  const handleChange = (e) => {
    let { value: inputValue } = e.target;

    const cleanNumberRegex = /,/g;
    const cleanedInput = inputValue.replace(cleanNumberRegex, "");

    const reg = /^-?(\d*?\d*)?$/;

    if (reg.test(cleanedInput) || inputValue === "") {
      let formattedValue;

      if (cleanedInput === "") {
        formattedValue = cleanedInput;
      } else {
        const formattedIntegerPart = new Intl.NumberFormat("en-US").format(
          parseInt(cleanedInput) || 0,
        );

        formattedValue = formattedIntegerPart;
      }
      return formattedValue;
    }
  };
  return (
    <Form.Item
      name="loanAmount"
      required
      rules={[
        {
          required: true,
          message: "Дүнг бичиж оруулна уу",
          whitespace: true,
        },
      ]}
      getValueFromEvent={handleChange}
    >
      <Input
        {...props}
        placeholder="Дүнг бичиж оруулна уу"
        className="mt-2 border-none bg-[#3E444C] font-bold text-white transition duration-300 ease-in-out"
        classNames={{
          input:
            "font-bold transition duration-300 ease-in-out placeholder:text-muted-foreground",
        }}
        variant="borderless"
        prefix={"₮"}
        onChange={handleChange}
        maxLength={16}
      />
    </Form.Item>
  );
};

const LoanModal = ({ setIsOpen }) => {
  const containerRef = useRef(null);
  useMaskCloser(containerRef, setIsOpen);
  const [innerOpen, setInnerOpen] = useState(false);
  const [radio, setRadio] = useState({
    contract: true,
    debt: false,
  });
  const [form] = Form.useForm();

  const [mutation, { loading }] = useMutation(
    mutations.COMPANY_SEND_LOAN_REQUEST,
  );

  const toggleRadio = (state) => {
    setRadio(state);
  };

  const handleSubmit = (values) => {
    const CONTRACT_LOAN_TEXT = "contract";
    const DEBT_LOAN_TEXT = "debt";
    const loanType = radio.contract ? CONTRACT_LOAN_TEXT : DEBT_LOAN_TEXT;

    mutation({
      variables: {
        loanType,
        requestAmount: values.loanAmount,
      },
    })
      .then(() => {
        setIsOpen(false);
        setInnerOpen(true);
      })
      .catch((err) => {
        CustomAlert.error(err.message);
      });
  };

  return (
    <Form onFinish={handleSubmit} form={form}>
      <div
        ref={containerRef}
        className="rounded-3xl bg-[#323840] p-14 text-white shadow-md lg:min-w-full"
      >
        <img
          src="/images/mbank/m-logo.png"
          className="h-auto object-scale-down"
        />
        <div className="mt-8" />
        <span className="text-[22px] font-bold">
          Хүсч буй зээлийн төрөл, дүнг оруулна уу.
        </span>
        <div className="mt-6" />
        <div className="flex gap-5">
          <div
            className="flex-1 cursor-pointer rounded-xl bg-[#3E444C] p-4"
            onClick={() =>
              toggleRadio({
                contract: true,
              })
            }
          >
            <div className="flex items-start gap-x-3">
              <div className="mt-[4.5px]">
                {radio.contract ? <RadioActive /> : <RadioInActive />}
              </div>

              <div className="flex flex-col">
                <span className="text-start text-base font-bold">
                  Гэрээ барьцаалсан зээл
                </span>
                <div className="mt-4 text-sm font-semibold">
                  Гэрээний үнийн дүнгийн 80%
                </div>
                <div className="mt-3.5 flex gap-x-4 text-sm font-medium">
                  <div className="flex items-center gap-x-1.5">
                    <BadgeDiscount />
                    <span>18% - 24%</span>
                  </div>
                  <div className="flex items-center gap-x-1.5">
                    <Calendar />
                    <span>18 сар</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="flex-1 cursor-pointer rounded-xl bg-[#3E444C] p-4"
            onClick={() =>
              toggleRadio({
                debt: true,
              })
            }
          >
            <div className="flex items-start gap-x-3">
              <div className="mt-[4.5px]">
                {radio.debt ? <RadioActive /> : <RadioInActive />}
              </div>

              <div className="flex flex-col">
                <span className="text-start text-base font-bold">
                  Авлага барьцаалсан зээл
                </span>
                <div className="mt-4 text-sm font-semibold">
                  Нэхэмжлэхийн үнийн дүнгийн 90%
                </div>
                <div className="mt-3.5 flex gap-x-4 text-sm font-medium">
                  <div className="flex items-center gap-x-1.5">
                    <BadgeDiscount />
                    <span>18% - 24%</span>
                  </div>
                  <div className="flex items-center gap-x-1.5">
                    <Calendar />
                    <span>90 хоног</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-5" />
        <div className="flex flex-col rounded-xl bg-[#3E444C] px-4 py-2.5">
          <span className="text-sm font-medium">Дүн</span>
          <NumericInput />
        </div>

        <div className="h-12" />
        <p className="m-0 leading-[30px] font-medium md:text-base">
          Та Нийлүүлэгчийн портал дээрх бүртгэлийн дор дурдсан мэдээллээ М
          банканд өгөхийг зөвшөөрч байна уу?
        </p>
        <div className="mt-6" />
        <p className="m-0 leading-[30px] font-medium md:text-base">
          Та зөвшөөрсөн тохиолдолд М банкны ажилтнууд тантай холбогдож банкны
          бүтээгдэхүүн үйлчилгээг санал болгох болно.
        </p>
        <div className="mt-7" />
        <details className="group peer max-w-fit rounded-xl bg-[#3E444C] p-5 shadow-md">
          <summary className="cursor-pointer group-open:mb-3">
            М банканд өгөх мэдээллийн жагсаалт
          </summary>
          <ol className="m-0 px-10">
            <li>Байгууллагын регистрийн дугаар, нэр, хаяг</li>
            <li>Гүйцэтгэх захирлын овог нэр, холбоо барих мэдээлэл</li>
            <li>Ажилтны овог нэр, холбоо барих мэдээлэл</li>
          </ol>
        </details>
        <div className="mt-10 flex gap-3">
          <Button
            disabled={loading}
            htmlType="button"
            size="large"
            className="border-[#D0D5DD ] borderbg-white rounded-lg font-medium hover:border-[#B0B5BD] hover:bg-[#F3F4F6] hover:text-black disabled:cursor-not-allowed disabled:bg-[#D0D5DD] disabled:text-black disabled:opacity-50"
            onClick={() => setIsOpen(false)}
          >
            Татгалзах
          </Button>
          <Button
            loading={loading}
            htmlType="submit"
            size="large"
            className="border border-[#21CDA8] bg-[#21CDA8] font-medium hover:border-[#1DA88A] hover:bg-[#1DA88A] hover:text-black"
          >
            Зөвшөөрөх
          </Button>
        </div>
      </div>
      <Modal
        width={400}
        centered
        title={
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-[8px] border-[#ECFDF3] bg-[#D1FADF]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                fill="#039855"
                fillRule="evenodd"
                d="M12 4a8 8 0 100 16 8 8 0 000-16zM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12z"
                clipRule="evenodd"
              ></path>
              <path
                fill="#039855"
                fillRule="evenodd"
                d="M15.707 9.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L11 12.586l3.293-3.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        }
        footer={null}
        open={innerOpen}
        onCancel={() => setInnerOpen(!innerOpen)}
      >
        <h4 className="m-0 text-lg font-semibold text-[#101828]">Амжилттай</h4>
        <p className="text-muted-foreground mt-4 mb-1">
          Таны зээлийн хүсэлтийг М банкруу амжилттай илгээлээ.
        </p>

        <Button
          type="primary"
          size="large"
          className="mt-6 w-full bg-[#2F80ED]"
          onClick={() => setInnerOpen(false)}
          htmlType="button"
        >
          Дуусгах
        </Button>
      </Modal>
    </Form>
  );
};

const MegaRing = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="none"
    viewBox="0 0 32 32"
  >
    <circle cx="16" cy="16" r="16" fill="#DCEAFF"></circle>
    <path
      fill="#2F80ED"
      d="M21.092 15.637a1.091 1.091 0 112.182 0 1.091 1.091 0 01-2.182 0z"
    ></path>
    <path
      fill="#2F80ED"
      fillRule="evenodd"
      d="M11.623 17.313l.535 2.672a.472.472 0 00.934-.092v-2.438h1.454v2.438a1.926 1.926 0 01-3.815.378l-.534-2.673 1.426-.285z"
      clipRule="evenodd"
    ></path>
    <path
      fill="#2F80ED"
      fillRule="evenodd"
      d="M22.546 12.734c0-1.966-2.134-3.19-3.83-2.197l-2.836 1.659a6.545 6.545 0 01-3.305.896h-1.301a2.546 2.546 0 000 5.09h1.298c1.164 0 2.306.31 3.31.899l2.832 1.66c1.697.994 3.832-.23 3.832-2.197v-5.81zm-3.096-.941c.727-.426 1.642.099 1.642.941v5.81a1.09 1.09 0 01-1.643.942l-2.832-1.66a7.999 7.999 0 00-1.344-.628v-3.12a7.999 7.999 0 001.342-.627l2.835-1.658zm-5.631 2.656c-.41.064-.826.097-1.244.097h-1.301a1.09 1.09 0 100 2.182h1.298c.42 0 .836.033 1.247.098v-2.377z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const HeartRate = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="none"
    viewBox="0 0 32 32"
  >
    <circle cx="16" cy="16" r="16" fill="#DCEAFF"></circle>
    <path
      fill="#2F80ED"
      fillRule="evenodd"
      d="M18.625 12.313a.708.708 0 00-.651.429L16.5 16.18l-.411-.96a.708.708 0 00-.651-.43h-5.313v1.417h4.845l.879 2.05a.708.708 0 001.302 0l1.474-3.439.411.96c.112.26.368.43.651.43h3.188v-1.417h-2.72l-.879-2.05a.708.708 0 00-.651-.43z"
      clipRule="evenodd"
    ></path>
    <path
      fill="#2F80ED"
      fillRule="evenodd"
      d="M15.336 9.125h2.328c.767 0 1.386 0 1.888.041.516.042.97.131 1.39.345.666.34 1.207.881 1.547 1.548.214.42.303.873.345 1.39.041.5.041 1.12.041 1.887v2.328c0 .767 0 1.386-.041 1.888-.042.516-.131.97-.345 1.39a3.542 3.542 0 01-1.548 1.547c-.42.214-.873.303-1.39.345-.5.041-1.12.041-1.887.041h-2.328c-.767 0-1.386 0-1.888-.041-.516-.042-.97-.131-1.39-.345a3.542 3.542 0 01-1.547-1.548c-.214-.42-.303-.873-.345-1.39-.041-.5-.041-1.12-.041-1.887v-2.328c0-.767 0-1.386.041-1.888.042-.516.131-.97.345-1.39a3.542 3.542 0 011.548-1.547c.42-.214.873-.303 1.39-.345.5-.041 1.12-.041 1.887-.041zm-1.773 1.453c-.428.035-.675.1-.861.195-.4.204-.725.53-.929.929-.095.187-.16.433-.195.861-.036.437-.036.999-.036 1.804v2.266c0 .805 0 1.367.036 1.804.035.428.1.674.195.861.204.4.53.725.929.929.187.095.433.16.861.195.437.036.999.036 1.804.036h2.266c.805 0 1.367 0 1.804-.036.428-.035.674-.1.861-.195.4-.204.725-.53.929-.929.095-.186.16-.433.195-.861.036-.437.036-.999.036-1.804v-2.266c0-.805 0-1.367-.036-1.804-.035-.428-.1-.675-.195-.861a2.125 2.125 0 00-.929-.929c-.186-.095-.433-.16-.861-.195-.437-.036-.999-.036-1.804-.036h-2.266c-.805 0-1.367 0-1.804.036z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const BadgeDiscount = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    viewBox="0 0 16 17"
  >
    <path
      fill="#21CDA8"
      fillRule="evenodd"
      d="M9.057 4.463l-.526-.694a.667.667 0 00-1.062 0l-.526.694a1.4 1.4 0 01-1.306.54l-.862-.118a.667.667 0 00-.752.751l.119.862A1.4 1.4 0 013.6 7.805l-.694.525a.667.667 0 000 1.063l.694.526a1.4 1.4 0 01.54 1.306l-.118.862a.667.667 0 00.752.751l.862-.118a1.4 1.4 0 011.306.54l.526.694a.667.667 0 001.062 0l.526-.693a1.4 1.4 0 011.306-.541l.862.118a.667.667 0 00.752-.75l-.119-.863a1.4 1.4 0 01.541-1.306l.694-.526a.667.667 0 000-1.063l-.694-.525a1.4 1.4 0 01-.54-1.307l.118-.862a.667.667 0 00-.752-.751l-.862.119a1.4 1.4 0 01-1.306-.541zm.537-1.5a2 2 0 00-3.188 0l-.525.694a.067.067 0 01-.063.026l-.862-.119a2 2 0 00-2.254 2.254l.119.862a.067.067 0 01-.026.062l-.693.526a2 2 0 000 3.187l.693.526c.02.015.03.039.026.062l-.119.863a2 2 0 002.254 2.253l.862-.118a.067.067 0 01.063.025l.525.694a2 2 0 003.188 0l.526-.694a.066.066 0 01.062-.025l.862.118a2 2 0 002.254-2.254l-.119-.862a.067.067 0 01.026-.062l.693-.526a2 2 0 000-3.187l-.693-.526a.067.067 0 01-.026-.062l.119-.862a2 2 0 00-2.254-2.254l-.862.119a.067.067 0 01-.063-.026l-.525-.694z"
      clipRule="evenodd"
    ></path>
    <path
      fill="#21CDA8"
      fillRule="evenodd"
      d="M6.667 8.195a.667.667 0 110-1.334.667.667 0 010 1.334zm3.138-.196l-2.667 2.667a.667.667 0 01-.943-.943l2.667-2.666a.667.667 0 11.943.942zm-1.138 2.196a.667.667 0 101.333 0 .667.667 0 00-1.333 0z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const Calendar = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    viewBox="0 0 16 17"
  >
    <path
      fill="#21CDA8"
      fillRule="evenodd"
      d="M6 3.528a.667.667 0 00-1.333 0v.685a6.423 6.423 0 00-.168.011c-.375.03-.72.096-1.043.261-.502.256-.91.664-1.165 1.166-.165.323-.23.668-.262 1.042C2 7.054 2 7.497 2 8.033v2.99c0 .536 0 .979.03 1.34.03.374.096.719.26 1.042.256.502.664.91 1.166 1.166.324.165.668.23 1.043.26.36.03.804.03 1.34.03h4.322c.537 0 .98 0 1.34-.03.375-.03.72-.095 1.043-.26.502-.256.91-.664 1.165-1.166.165-.323.23-.668.261-1.042.03-.361.03-.804.03-1.34v-2.99c0-.536 0-.979-.03-1.34-.03-.374-.096-.719-.26-1.042a2.667 2.667 0 00-1.166-1.166c-.324-.165-.668-.23-1.043-.26a6.403 6.403 0 00-.168-.012v-.685a.667.667 0 10-1.333 0v.667H6v-.667zM4.607 5.553c-.292.024-.441.067-.546.12-.25.128-.455.332-.582.583-.053.104-.097.254-.12.546-.025.3-.026.688-.026 1.26v2.933c0 .57 0 .959.025 1.259.024.292.068.442.12.546.128.25.332.455.583.583.105.053.254.096.546.12.3.024.689.025 1.26.025h4.266c.571 0 .96 0 1.26-.025.292-.024.441-.067.546-.12.25-.128.454-.332.582-.583.053-.104.097-.254.12-.546.025-.3.026-.688.026-1.26V8.062c0-.57 0-.959-.025-1.259-.024-.292-.067-.442-.12-.546a1.333 1.333 0 00-.583-.583c-.105-.053-.254-.096-.546-.12-.3-.024-.689-.025-1.26-.025H5.867c-.571 0-.96 0-1.26.025zM6 8.195a.667.667 0 11-1.333 0 .667.667 0 011.333 0zm2 .666a.667.667 0 100-1.333.667.667 0 000 1.333zm2.667 0a.667.667 0 100-1.333.667.667 0 000 1.333zM8 11.528a.667.667 0 100-1.333.667.667 0 000 1.333zm-2-.667a.667.667 0 11-1.333 0 .667.667 0 011.333 0z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const RadioActive = () => (
  <svg
    className="transition duration-300 ease-in-out"
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="18"
    fill="none"
    viewBox="0 0 17 18"
  >
    <circle cx="8.5" cy="8.76" r="8.5" fill="#CBF6EC"></circle>
    <circle cx="8.5" cy="8.76" r="5.5" fill="#23CDA8"></circle>
  </svg>
);

const RadioInActive = () => (
  <svg
    className="transition duration-300 ease-in-out"
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="18"
    fill="none"
    viewBox="0 0 17 18"
  >
    <circle cx="8.5" cy="9" r="8.5" fill="#DADADA"></circle>
  </svg>
);
