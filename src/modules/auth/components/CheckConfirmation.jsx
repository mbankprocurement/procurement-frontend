import { Link, useNavigate, useLocation } from "react-router-dom";

import { MailOutlined, ArrowLeftOutlined } from "@ant-design/icons";

export function Component() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) return null;
  return (
    <div className="mx-auto flex h-screen flex-col items-center justify-center bg-white">
      <div className="flex flex-row justify-center rounded-lg">
        <div className="flex flex-row items-center justify-between">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-200">
              <MailOutlined className="text-3xl font-semibold text-blue-500" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 text-clip whitespace-nowrap ">
        <p className="text-bold-dark text-3xl font-semibold leading-10 ">
          Бүртгэлээ баталгаажуулна уу
        </p>
      </div>
      <div className="mx-1 mt-3 text-clip whitespace-nowrap">
        <p className="text-center text-base font-normal text-primary-gray">
          Таны <span className="text-primary-dark">{state.email}</span> хаягаар
          баталгаажуулах имэйлийг
          <br />
          илгээлээ.
        </p>
      </div>
      <div className="mt-6">
        <p className="text-center text-sm font-normal text-primary-gray">
          Имэйл ирээгүй юу?&nbsp;
          <span
            onClick={() => navigate("/login", { state: { state: "resend" } })}
            className="cursor-pointer font-medium text-blue-500"
          >
            Дахин илгээх
          </span>
        </p>
      </div>
      <div className="mt-8 text-center">
        <ArrowLeftOutlined className="mr-2 text-xs text-blue-500" />
        <Link to="/login">Нэвтрэх хэсэг рүү буцах</Link>
      </div>
    </div>
  );
}

Component.displayName = "Check_confirmation_page";
