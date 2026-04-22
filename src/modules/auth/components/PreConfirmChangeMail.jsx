import { useEffect } from "react";
import { logOut } from "@/modules/layout/providers/authProvider";
import { Link, useSearchParams } from "react-router-dom";
import { Result, Button } from "antd";
import { useMutation } from "@apollo/client";
import { mutations } from "../graphql";
import alert from "../../common/components/Alert";
import { useAppContext } from "@/app/providers/AppProvider";

export function Component() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");
  const { currentUser } = useAppContext();

  useEffect(() => {
    if (currentUser) {
      logOut(`/pre-confirm-change-mail?token=${token}&email=${email}`);
    }
  }, [currentUser, token, email]);

  const [preConfirmChangeMail] = useMutation(
    mutations.PRE_CONFIRM_SUPPLIER_CHANGE_EMAIL,
    {
      variables: {
        token,
      },
    },
  );

  if (!token || !email) {
    return (
      <Result
        status="error"
        title="Токений хүчинтэй хугацаа дууссан байна."
        subTitle="Та дахин хүсэлт илгээнэ үү."
        extra={[
          <Link to="/login" key="login">
            <Button type="primary" key="console">
              Дахин хүсэлт илгээх
            </Button>
          </Link>,
        ]}
      />
    );
  }

  if (currentUser) return null;

  const handleConfirm = () => {
    preConfirmChangeMail()
      .then(() => {
        alert.success(
          <p>
            Таны{" "}
            <a href={`mailto:${email}`} className="underline">
              {email}
            </a>{" "}
            имэйл хаяг руу баталгаажуулах холбоос илгээгдлээ. Та баталгаажуулсны
            дараа мэдээлэл солигдох болно.
          </p>,
        );
      })
      .catch((err) => alert.error(err.message));
  };
  return (
    <Result
      title={
        <p>
          Таны{" "}
          <a href={`mailto:${email}`} className="underline">
            {email}
          </a>{" "}
          имэйл хаяг руу баталгаажуулах холбоос илгээх үү?
        </p>
      }
      extra={
        <div className="flex justify-center gap-6">
          <Link to="/login">
            <Button key="console">Нэвтрэх</Button>
          </Link>
          <Button type="primary" key="console" onClick={handleConfirm}>
            Батлах
          </Button>
        </div>
      }
    />
  );
}
