import { Table, Avatar } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useQuery } from "@apollo/client";
import { useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";

import { EVALUATIONS } from "../graphql/queries";
import { Loading } from "../../common/components";
import { formattedDateTime, readFileUrl } from "../../common/utils";
import UserCard from "./UserCard";
import { CustomRate } from "./Evaluation";

export default function EvaluationsTable() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userIds = searchParams.getAll("userId");
  const companyIds = searchParams.getAll("companyId");
  const search = searchParams.get("search");
  const dateStrings = searchParams.get("dateRange");
  const dates = dateStrings?.split(",").map((dateString) => dayjs(dateString));

  const { data, loading } = useQuery(EVALUATIONS, {
    variables: {
      status: ["pending", "rejected"],
      userIds: userIds.length > 0 ? userIds : null,
      companyIds: companyIds.length > 0 ? companyIds : null,
      nameOrReg: search,
      dateRange: dates,
      sortField: "createdAt",
      sortDirection: -1,
    },
  });

  const statusDict = {
    pending: "Хүлээгдэж буй",
    rejected: "Буцаасан",
  };

  const columns = [
    {
      title: "Ажилтны нэр",
      render: ({ createdUser }) => {
        const name = `${createdUser.lastName[0]}. ${createdUser.firstName}`;
        const url = readFileUrl(createdUser.profilePicture || {});

        return (
          <div className="flex items-center gap-2">
            <Avatar
              className="transition-transform duration-300 hover:scale-125"
              size={50}
              src={url}
              alt="logo"
              icon={<UserOutlined />}
            />
            <span className="group/item relative">
              <span>{name}</span>
              <UserCard user={createdUser} />
            </span>
          </div>
        );
      },
    },
    {
      title: "Нийлүүлэгч",
      render: ({ company }) => company.basicInfo.name,
    },
    {
      title: "Регистр",
      render: ({ company }) => company.basicInfo.registrationNumber,
    },
    {
      title: "Үнэлгээ",
      render: ({
        communicationScore,
        deliveryScore,
        priceScore,
        qualityScore,
        timeScore,
      }) => {
        const rates = [
          communicationScore,
          deliveryScore,
          priceScore,
          qualityScore,
          timeScore,
        ];
        const totalRates = rates.reduce((acc, rate) => (acc += rate));
        const rateAverage = totalRates / rates.filter((rate) => rate).length;
        return (
          <div className="flex gap-2 text-secondary-blue">
            <span className="font-semibold">
              {rateAverage.toFixed(1) || "0.0"}
            </span>
            <CustomRate
              defaultValue={rateAverage}
              disabled
              className="text-secondary-blue"
            />
          </div>
        );
      },
      width: 200,
    },
    {
      title: "Үнэлгээний статус",
      render: ({ status }) => (
        <span className="rounded-xl bg-[#F8D9D9] px-4 py-1 text-[#EE0E0E]">
          {statusDict[status]}
        </span>
      ),
    },
    {
      title: "Ажилтан үүсгэсэн огноо",
      render: ({ createdAt, createdUser }) => (
        <div className="flex flex-col">
          <span>{formattedDateTime(createdAt)}</span>
          <span className="text-secondary-blue">{createdUser.email}</span>
        </div>
      ),
    },
    {
      title: "Админ шалгасан огноо",
      render: ({ checkedAt, checkedUser }) => (
        <div className="flex flex-col">
          <span>{checkedAt ? formattedDateTime(checkedAt) : null}</span>
          <span className="text-secondary-blue">{checkedUser?.email}</span>
        </div>
      ),
    },
  ];

  if (loading) {
    return <Loading />;
  }

  return (
    <Table
      columns={columns}
      rowClassName="cursor-pointer"
      dataSource={data.evaluations}
      rowKey={({ _id }) => _id}
      onRow={({ _id }) => ({
        onClick: () => {
          navigate(`/evaluations/${_id}`);
        },
      })}
      pagination={{
        position: ["bottomCenter"],
      }}
    />
  );
}
