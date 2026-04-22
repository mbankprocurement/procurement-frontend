import { Button, Card, Skeleton } from "antd";
import {
  GradientCheckIcon,
  GradientCloseIcon,
  GradientMoneyIcon,
  GradientTelegramIcon,
} from "../../../assets/icons";
import { Space } from "antd";
import { Carousel } from "antd";
import { useState } from "react";
import { useRef } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";

import { useSupplierTenderResponseCounts } from "../hooks/supplier";
import { DatePicker } from "antd";
import dayjs from "dayjs";

import { useSearchParams } from "react-router-dom";
import { Modal } from "antd";
import { Form } from "antd";
import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";
import { Input } from "antd";
import { useEffect } from "react";
import { OpenTendersList } from "./OpenTendersList";
import ParticipatedTendersList from "./ParticipatedTendersList";

export const Component = () => {
  return (
    <div className="max-h-[calc(100vh-64px)] overflow-hidden">
      {/* Header - Flexbox */}
      <header className="border-b bg-white">
        <div className="mx-[50px] flex items-center justify-between py-4">
          <h4 className="m-0 text-base font-semibold">Хянах самбар</h4>
        </div>
      </header>

      {/* Main Content - Grid */}
      <main className="mx-[50px] my-4">
        <div className="flex flex-col gap-4">
          {/* Stats - Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <TenderHistoryCards />
            <DashboardCarousel />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ParticipatedTendersList />
            <OpenTendersList />
          </div>
        </div>
      </main>
    </div>
  );
};

const TenderHistoryCards = () => {
  const { data, loading, error } = useSupplierTenderResponseCounts();

  const {
    totalResponsesCount,
    awardedCount,
    notAwardedCount,
    totalProposalCount,
  } = data || {};

  const [searchParams, setSearchParams] = useSearchParams();

  if (loading) {
    return <Skeleton />;
  }

  if (error) {
    <p className="flex h-screen w-screen items-center justify-center text-red-500">
      Алдаа гарлаа
    </p>;
  }

  const updateDateParams = (values) => {
    const newParams = new URLSearchParams(searchParams);
    const yearValue = dayjs(values).year();
    newParams.set("year", parseInt(yearValue, 10));
    setSearchParams(newParams);
  };

  return (
    <Card
      title="Миний түүх"
      styles={{
        header: {
          padding: "7px 12px",
          fontSize: "14px",
        },
        body: {
          padding: 12,
        },
      }}
      extra={
        <DatePicker
          picker="year"
          defaultValue={dayjs(new Date())}
          onChange={updateDateParams}
          placeholder="Он сонгох"
          disabledDate={(currentDate) => {
            return currentDate.year() < 2023;
          }}
        />
      }
    >
      <Space size={12} direction="vertical" className="w-full">
        <div className="flex gap-4">
          <div className="flex w-full justify-between rounded-lg bg-[#F5F5F5]">
            <div className="flex flex-col justify-between py-2 pl-2">
              <span className="text-xs leading-5 text-[#717680]">
                Нийт оролцсон
              </span>
              <span className="m-0 text-2xl font-semibold text-[#2A2A2A]">
                {totalResponsesCount}
              </span>
            </div>

            <GradientTelegramIcon />
          </div>

          <div className="flex w-full justify-between rounded-lg bg-[#F5F5F5]">
            <div className="flex flex-col justify-between py-2 pl-2">
              <span className="text-xs leading-5 text-[#717680]">
                Үнийн санал өгсөн
              </span>
              <span className="m-0 text-2xl font-semibold text-[#2A2A2A]">
                {totalProposalCount}
              </span>
            </div>
            <GradientMoneyIcon />
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex w-full justify-between rounded-lg bg-[#F5F5F5]">
            <div className="flex flex-col justify-between py-2 pl-2">
              <span className="text-xs leading-5 text-[#717680]">
                Шалгарсан
              </span>
              <span className="m-0 text-2xl font-semibold text-[#2A2A2A]">
                {awardedCount}
              </span>
            </div>

            <GradientCheckIcon />
          </div>
          <div className="flex w-full justify-between rounded-lg bg-[#F5F5F5]">
            <div className="flex flex-col justify-between py-2 pl-2">
              <span className="text-xs leading-5 text-[#717680]">
                Шалгараагүй
              </span>
              <span className="m-0 text-2xl font-semibold text-[#2A2A2A]">
                {notAwardedCount}
              </span>
            </div>
            <GradientCloseIcon />
          </div>
        </div>
      </Space>
    </Card>
  );
};

const DashboardCarousel = () => {
  const [_, setActiveSlide] = useState(0);
  const handleBeforeChange = (_, next) => {
    setActiveSlide(next);
  };
  const carouselRef = useRef();
  return (
    <div className="relative h-full max-h-[228px] w-full">
      <Carousel
        dots={false}
        ref={carouselRef}
        beforeChange={handleBeforeChange}
      >
        <MbankBanner />
      </Carousel>
    </div>
  );
};

const MbankBanner = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-lg bg-[#00000099]" />
      <img
        src="/images/mbank/visual_6.jpeg"
        className="h-[228px] w-full rounded-lg object-cover"
      />

      <div className="absolute top-0 left-0 z-50 mx-4 my-auto flex h-full w-full items-center justify-between">
        <div className="flex flex-col gap-4">
          <span className="m-0 text-2xl font-semibold text-white">
            Хүүгээ биш үндсэн бизнесээ өсгө
          </span>
          <Button
            icon={<ArrowRightIcon />}
            iconPosition="end"
            className="max-w-fit cursor-pointer rounded-[10px] border-none bg-[#22CCA8] text-white"
            onClick={toggleModal}
          >
            Зээлийн хүсэлт илгээх
          </Button>
        </div>
        <div className="mr-10">
          <img
            src="/images/mbank/m-logo.png"
            className="z-50 object-contain"
            alt="M Logo"
          />
        </div>
      </div>
      <InfoModal
        open={isOpen}
        setIsOpen={setIsOpen}
        toggleModal={toggleModal}
      />
    </div>
  );
};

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
