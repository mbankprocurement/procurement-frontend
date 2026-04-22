import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge } from "antd";
import { useAppContext } from "@/app/providers/AppProvider";
import RadioButtonGroup from "./RadioButtonGroup";

const RadioButtons = ({ count }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAppContext();
  const [value, setValue] = useState(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const filterValue = searchParams.get("filter");

    if (filterValue) setValue(filterValue);

    if (currentUser.role !== "superadmin") {
      if (location.pathname !== "/companies") {
        if (["/planned", "/assess"].includes(location.pathname)) {
          searchParams.set(["filter"], "me");
          navigate(`?${searchParams.toString()}`);
        }
      } else if (filterValue !== "confirmed") {
        searchParams.set(["filter"], "confirmed");
        navigate(`?${searchParams.toString()}`);
      }
    }
  }, [location.search]);

  let options = [];

  if (location.pathname === "/companies") {
    if (currentUser.role === "superadmin") {
      options = [
        {
          value: "confirmed",
          label: (
            <div className="flex items-center gap-2">
              Баталгаажсан
              <Badge color="#1677ff" count={count[0]} overflowCount={10000} />
            </div>
          ),
        },
        {
          value: "pending",
          label: (
            <div className="flex items-center gap-2">
              Хүлээгдэж буй
              <Badge color="#1677ff" count={count[1]} overflowCount={10000} />
            </div>
          ),
        },
        {
          value: "rejected",
          label: (
            <div className="flex items-center gap-2">
              Мэдээлэл дутуу
              <Badge color="#1677ff" count={count[2]} overflowCount={10000} />
            </div>
          ),
        },
        {
          value: "empty",
          label: (
            <div className="flex items-center gap-2">
              Мэдээлэл хоосон
              <Badge color="#1677ff" count={count[3]} overflowCount={10000} />
            </div>
          ),
        },
      ];
    }
  }

  if (location.pathname !== "/companies") {
    if (
      currentUser.role === "superadmin" ||
      (["admin", "user"].includes(currentUser.role) &&
        ["/announce", "/procurement-history"].includes(location.pathname))
    ) {
      options = [
        {
          value: "me",
          label: (
            <div className="flex items-center gap-2">
              Миний
              <Badge color="#1677ff" count={count[0]} overflowCount={10000} />
            </div>
          ),
        },
        {
          value: "group",
          label: (
            <div className="flex items-center gap-2">
              Групп
              <Badge color="#1677ff" count={count[1]} overflowCount={10000} />
            </div>
          ),
        },
      ];
    }
  }

  return (
    <RadioButtonGroup
      options={options}
      defaultValue={value}
      onChange={(event) => {
        const urlParams = new URLSearchParams(location.search);
        urlParams.set(["filter"], event.target.value);

        setValue(event.target.value);
        navigate(`?${urlParams.toString()}`);
      }}
    />
  );
};
export default RadioButtons;
