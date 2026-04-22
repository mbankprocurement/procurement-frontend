import {
  CheckCircleLinear,
  ClockCircleLinear,
  FileEditLinearIcon,
  InboxEmptyLinear,
  TriangleExclamation,
} from "../../../../assets/icons";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { Skeleton, Radio } from "antd";
import { RadioButton } from "./RadioButton";
import { generateVariables } from "../../utils";
import { useAppContext } from "@/app/providers/AppProvider";

const buttonOptions = [
  {
    label: "Баталгаажсан",
    value: "confirmed",
    Icon: CheckCircleLinear,
  },
  {
    label: "Зассан",
    value: "changed",
    Icon: FileEditLinearIcon,
  },
  {
    label: "Хүлээгдэж буй",
    value: "pending",
    Icon: ClockCircleLinear,
  },
  {
    label: "Дутуу",
    value: "rejected",
    Icon: TriangleExclamation,
  },
  {
    label: "Хоосон",
    value: "empty",
    Icon: InboxEmptyLinear,
  },
];

export const RadioButtons = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryVariables = generateVariables(searchParams);
  const defaultBtnValue = queryVariables.filter || "confirmed";

  const handleChange = (e) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("filter", e.target.value);
    newParams.set("page", 1);

    setSearchParams(newParams);
  };

  const { data, loading } = useQuery(queries.companiesCounts, {
    variables: queryVariables,
  });

  const { currentUser } = useAppContext();
  let options = buttonOptions;

  if (currentUser.role !== "superadmin") {
    options = options.filter(({ value }) => value === "confirmed");
  }

  if (loading) {
    return (
      <div className="flex gap-1">
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <Skeleton.Input active key={index} />
          ))}
      </div>
    );
  }

  return (
    <Radio.Group
      buttonStyle="solid"
      defaultValue="confirmed"
      onChange={handleChange}
      value={defaultBtnValue}
    >
      {options.map(({ value, label, Icon }) => (
        <RadioButton
          key={value}
          text={label}
          value={value}
          Icon={Icon}
          selectedValue={defaultBtnValue}
          count={data?.companiesCounts[value]}
        />
      ))}
    </Radio.Group>
  );
};
