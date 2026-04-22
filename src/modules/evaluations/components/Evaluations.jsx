import { Segmented, Card, DatePicker as AntDatePicker } from "antd";
import { useState } from "react";

import { Loading, Search } from "../../common/components";
import EvaluationsTable from "./EvaluationsTable";
import { queries } from "../graphql";
import EvaluationsList from "./EvaluationsList";
import { useEvaluationsCount } from "../hooks";
import { Filter } from "../../common/components";

import { useSearchParams } from "react-router-dom";
import { useGenerateParams } from "../../common/hooks/useGenerateParams";
import locale from "antd/es/date-picker/locale/mn_MN";
import dayjs from "dayjs";
import "dayjs/locale/mn";

const RANGE_PRESETS = [
  {
    label: "Өнгөрсөн 7 хоног",
    value: [dayjs().subtract(7, "day"), dayjs()],
  },
  {
    label: "Өнгөрсөн 14 хоног",
    value: [dayjs().subtract(14, "day"), dayjs()],
  },
  {
    label: "Өнгөрсөн сар",
    value: [dayjs().subtract(1, "month"), dayjs()],
  },
  {
    label: "Өнгөрсөн 3 сар",
    value: [dayjs().subtract(3, "month"), dayjs()],
  },
];

function DatePicker() {
  const [searchParams, setSearchParams] = useSearchParams();
  const commonQueryParams = useGenerateParams();

  const onRangeChange = (dates) => {
    if (dates) {
      dates = dates.map((date) => date.toISOString());
      searchParams.set("dateRange", dates);
      setSearchParams(searchParams);
    } else {
      searchParams.delete("dateRange");
      setSearchParams(searchParams);
    }
  };

  return (
    <AntDatePicker.RangePicker
      locale={locale}
      presets={RANGE_PRESETS}
      onChange={onRangeChange}
      defaultValue={commonQueryParams?.dateRange}
    />
  );
}

export const Component = () => {
  const [selectValue, setSelectValue] = useState("me");

  return (
    <section className="mx-[50px] my-[20px]">
      <Card>
        <div className="flex justify-between">
          <span className="text-base font-semibold">Нийлүүлэгчийн үнэлгээ</span>
          <div className="flex gap-2">
            <DatePicker />
            <CompanyFilter mine={selectValue === "me"} />
            <UserFilter mine={selectValue === "me"} />
            <Search placeholder="Нийлүүлэгчийн нэр, РД" />
          </div>
        </div>
        <div className="mt-2 w-1/2">
          <SelectSegment
            selectValue={selectValue}
            setSelectValue={setSelectValue}
          />
        </div>
        <div className="mt-2">
          <Content segmentedValue={selectValue} />
        </div>
      </Card>
    </section>
  );
};

function SelectSegment({ selectValue, setSelectValue }) {
  const {
    pendingCount,
    groupLoading,
    mineLoading,
    mineCount,
    groupCount,
    pendingLoading,
  } = useEvaluationsCount();

  if (pendingLoading || groupLoading || mineLoading) {
    return <Loading />;
  }
  const segmentedOptions = [
    {
      label: (
        <div className="min-w-[142px]">
          Миний &nbsp; |&nbsp; <span className="font-bold">{mineCount}</span>
        </div>
      ),
      value: "me",
    },
    {
      label: (
        <div className="min-w-[142px]">
          Групп&nbsp; |&nbsp; <span className="font-bold">{groupCount}</span>
        </div>
      ),
      value: "group",
    },
    {
      label: (
        <div className="min-w-[142px]">
          Хүлээгдэж буй&nbsp; | &nbsp;{" "}
          <span className="font-bold">{pendingCount}</span>
        </div>
      ),
      value: "pending",
    },
  ];

  return (
    <Segmented
      value={selectValue}
      onChange={(value) => {
        setSelectValue(value);
      }}
      options={segmentedOptions}
    />
  );
}

const Content = ({ segmentedValue }) => {
  if (segmentedValue === "pending") {
    return <EvaluationsTable />;
  }

  return <EvaluationsList segment={segmentedValue} />;
};

const CompanyFilter = ({ mine }) => {
  const mapper = (companies = []) =>
    companies.map((company) => ({
      label: company.fullCompanyName,
      value: company._id,
      searchKeys: ["fullCompanyName"],
    }));

  const props = {
    buttonText: "Компани",
    variables: {
      mine,
    },
    mapper,
    filterKey: "companyIds",
    queryString: queries.BRANCH_COMPANIES_WITH_EVALUATIONS,
  };
  return <Filter {...props} />;
};

const UserFilter = ({ mine }) => {
  const mapper = (users = []) =>
    users.map((user) => {
      const name = `${user.lastName[0]}. ${user.firstName}`;
      return {
        label: name,
        value: user._id,
        searchKeys: ["firstName", "lastName"],
      };
    });

  const props = {
    buttonText: "Ажилтан",
    variables: {
      mine,
    },
    mapper,
    filterKey: "userIds",
    queryString: queries.USERS_WITH_EVALUATIONS,
  };
  return <Filter {...props} />;
};
