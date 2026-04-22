import { useReducer, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLazyQuery, useQuery } from "@apollo/client";
import { DatePicker, Select, Card, Row, Col } from "antd";
import { motion } from "framer-motion";
import dayjs from "dayjs";
import locale from "antd/es/date-picker/locale/mn_MN";
import "dayjs/locale/mn";

import {
  CURRENT_BRANCH_COMPANIES as branchCompanyQueries,
  CATEGORIES_COUNT,
} from "../../system/graphql/queries";

import { useAppContext } from "@/app/providers/AppProvider";
import { queries } from "../graphql";

const { RangePicker } = DatePicker;
const currentYear = dayjs().year();
const calendarStartDate = `${currentYear}-01-01`;
const calendarEndDate = `${currentYear}-12-31`;
const defaultDate = [dayjs(calendarStartDate), dayjs(calendarEndDate)];

export default function ProcurementDashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAppContext();

  const reducer = (state, action) => {
    switch (action.type) {
      case "SET_TENDER_STATUS":
        return Object.assign({}, state, {
          tenderStatus: action.payload,
        });
      case "SET_SELECTED_COMPANY":
        return Object.assign({}, state, {
          selectedCompanyId: action.payload,
        });
      case "SET_SELECTED_START_DATE":
        return Object.assign({}, state, {
          selectedStartDate: action.payload,
        });
      case "SET_SELECTED_END_DATE":
        return Object.assign({}, state, {
          selectedEndDate: action.payload,
        });
      case "SET_COMPANY_TYPE":
        return Object.assign({}, state, {
          companyType: action.payload,
        });
      case "SET_SECTOR_TYPE":
        return Object.assign({}, state, {
          sectorType: action.payload,
        });
      default:
        return state;
    }
  };

  const [
    {
      tenderStatus,
      selectedCompanyId,
      selectedStartDate,
      selectedEndDate,
      companyType,
      sectorType,
    },
    dispatch,
  ] = useReducer(reducer, {
    tenderStatus: "total",
    companyType: "total",
    selectedStartDate: calendarStartDate,
    selectedEndDate: calendarEndDate,
    sectorType: "all",
  });

  const [debouncedQuery, { data: { tenderRecords = {} } = {} }] = useLazyQuery(
    queries.tenderRecords,
    {
      variables: {
        startDate: selectedStartDate,
        endDate: selectedEndDate,
        branchCompanyId: selectedCompanyId,
        status: tenderStatus,
        sectorType,
      },
    },
  );

  const {
    data: { companiesRecords = {} } = {},
    loading: companiesQueryLoading,
  } = useQuery(queries.companiesRecords);

  const [
    companiesRecordsDetailQuery,
    { data: { companiesRecordsDetail = {} } = {} },
  ] = useLazyQuery(queries.companiesRecordsDetail);

  const [
    companiesRecordsDetailQueryEsg,
    { data: { companiesRecordsDetail: companiesRecordsDetailEsg = {} } = {} },
  ] = useLazyQuery(queries.companiesRecordsDetail, {
    variables: {
      requireEsg: true,
    },
  });

  const { data: { branchCompaniesRecords = {} } = {} } = useQuery(
    queries.branchCompaniesRecords,
    {
      variables: {
        companyIds: selectedCompanyId,
        sectorType,
      },
    },
  );
  const [
    userRecordsQuery,
    { data: { usersRecords: usersRecordsDetail = {} } = {} },
  ] = useLazyQuery(queries.usersRecords);

  const { data: branchCompanies } = useQuery(branchCompanyQueries, {
    variables: {
      status: "active",
    },
  });

  const { data: categoriesCount } = useQuery(CATEGORIES_COUNT);

  const [tendersMiddleDaysQuery, { data: tendersMiddleDays }] = useLazyQuery(
    queries.TENDERS_MIDDLE_DAYS,
    {
      variables: {
        startDate: selectedStartDate,
        endDate: selectedEndDate,
        companyIds: selectedCompanyId,
        sectorType,
      },
    },
  );

  useEffect(() => {
    debouncedQuery();
    companiesRecordsDetailQuery({
      variables: {
        status: "total",
      },
    });
    companiesRecordsDetailQueryEsg({
      variables: {
        status: "total",
        requireEsg: true,
      },
    });
    userRecordsQuery();
    tendersMiddleDaysQuery();
  }, [
    debouncedQuery,
    companiesRecordsDetailQuery,
    companiesRecordsDetailQueryEsg,
    userRecordsQuery,
    tendersMiddleDaysQuery,
  ]);

  const {
    activeTendersCount,
    closedTendersCount,
    reviewingTendersCount,
    historyTendersCount,
    canceledTendersCount,
    totalTendersCount,
    rfqTendersCount,
    announceTypeOpenTendersCount,
    announceTypeClosedTendersCount,
  } = tenderRecords;


  const {
    confirmedSuppliersCount,
    rejectedSuppliersCount,
    pendingSuppliersCount,
    emptySuppliersCount,
    totalSuppliersCount,
    totalSuppliersWithMbank,
  } = companiesRecords;

  const { totalSoleTradersCount, totalCompaniesCount } = companiesRecordsDetail;
  const {
    totalCompaniesCount: totalCompaniesEsgCount,
    totalSoleTradersCount: totalSoleTradersEsgCount,
  } = companiesRecordsDetailEsg;

  const {
    activeBranchCompanies,
    inactiveBranchCompanies,
    totalBranchCompanies,
  } = branchCompaniesRecords;

  const { superAdminsCount, adminsCount, totalUsersCount, usersCount } =
    usersRecordsDetail;

  let branchCompaniesMap = branchCompanies?.currentBranchCompanies.map(
    (company) => ({
      label: company.fullCompanyName,
      value: company._id,
    }),
  );

  branchCompaniesMap = (branchCompaniesMap || []).sort((a, b) =>
    a?.label?.localeCompare(b?.label),
  );

  const handleSelect = (value) => {
    dispatch({ type: "SET_SELECTED_COMPANY", payload: value });
    dispatch({ type: "SET_SECTOR_TYPE", payload: "all" });

    setTimeout(() => debouncedQuery(), 200);
    tendersMiddleDaysQuery();
    userRecordsQuery();
  };

  const handleDate = (value) => {
    const format = "YYYY-MM-DD";
    const startDate = value ? value[0].format(format) : "";
    const endDate = value ? value[1].format(format) : "";

    dispatch({ type: "SET_SELECTED_START_DATE", payload: startDate });
    dispatch({ type: "SET_SELECTED_END_DATE", payload: endDate });

    setTimeout(() => debouncedQuery(), 200);
    tendersMiddleDaysQuery();
  };

  const handleTenderType = (value) => {
    dispatch({ type: "SET_TENDER_STATUS", payload: value });
    setTimeout(() => debouncedQuery(), 200);
  };

  const handlerCompanyType = (value) => {
    dispatch({ type: "SET_COMPANY_TYPE", payload: value });
    companiesRecordsDetailQuery({
      variables: {
        status: value,
      },
    });
  };

  const handleSectorChange = (value) => {
    dispatch({
      type: "SET_SECTOR_TYPE",
      payload: value,
    });
    dispatch({
      type: "SET_SELECTED_COMPANY",
      payload: [],
    });
    tendersMiddleDaysQuery();
  };

  let tenderRecordsArray = [
    {
      type: "active",
      count: activeTendersCount,
      url: "/tenders?status=open",
      label: "Идэвхтэй",
    },
    {
      type: "closed",
      count: closedTendersCount,
      url: "/tenders?status=registerClosed",
      label: "Хаасан",
    },
    {
      type: "reviewing",
      count: reviewingTendersCount,
      url: "/tenders?status=closed",
      label: "Үнэлгээ хийж байгаа",
    },
    {
      type: "history",
      count: historyTendersCount,
      url: "/tenders?status=awarded",
      label: "Түүх",
    },
    {
      type: "cancelled",
      count: canceledTendersCount,
      url: "/tenders?status=canceled",
      label: "Цуцалсан",
    },
    {
      type: "total",
      count: totalTendersCount,
      label: "Нийт",
    },
  ];

  let companiesRecordsArray = [
    {
      type: "confirmed",
      count: confirmedSuppliersCount,
      url: "/companies?filter=confirmed",
      label: "Баталгаажсан",
    },
    {
      type: "pending",
      count: pendingSuppliersCount,
      url: "/companies?filter=pending",
      label: "Хүлээгдэж буй",
      cn: "text-red-500",
    },
    // {
    //   type: "rejected",
    //   count: rejectedSuppliersCount,
    //   url: "/companies?filter=rejected",
    //   label: "Мэдээлэл дутуу",
    // },
    // {
    //   type: "empty",
    //   count: emptySuppliersCount,
    //   url: "/companies?filter=empty",
    //   label: "Мэдээлэл хоосон",
    // },
    {
      type: "total",
      count: totalSuppliersCount,
      label: "Зассан",
    },
    {
      type: "mbank",
      count: totalSuppliersWithMbank,
      label: "Мбанк",
      cn: "text-green-500",
    },
  ];

  if (currentUser.role !== "superadmin") {
    companiesRecordsArray = companiesRecordsArray.filter(
      (item) => item.type === "confirmed",
    );
  }

  return (
    <>
      <section>
        <div className="flex gap-3">
          <RangePicker
            defaultValue={defaultDate}
            locale={locale}
            cellRender={(current, info) => {
              if (info.type !== "date") return info.originNode;
              const style = {};
              if (current.date() === 1) {
                style.border = "1px solid #015eea";
                style.borderRadius = "50%";
              }
              if (current < calendarStartDate) {
                return null;
              }
              return (
                <div className="ant-picker-cell-inner" style={style}>
                  {current.date()}
                </div>
              );
            }}
            disabledDate={(current) => current < calendarStartDate}
            showNow={true}
            onChange={handleDate}
            presets={{}}
          />
          <div className="">
            {branchCompaniesMap?.length > 0 && (
              <Select
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                onChange={handleSelect}
                defaultValue={
                  currentUser.role === "superadmin"
                    ? []
                    : branchCompaniesMap[0].value
                }
                value={selectedCompanyId}
                style={{
                  minWidth: "200px",
                }}
                placeholder="Компани сонгох"
                options={branchCompaniesMap}
                mode="multiple"
                disabled={sectorType !== "all"}
              />
            )}
          </div>
          {currentUser.role === "superadmin" && (
            <Select
              defaultValue={"all"}
              placeholder="Сектор сонгох"
              className="max-w-[200px]"
              options={[
                { value: "all", label: "Бүгд" },
                { value: "4", label: "FMCG" },
                { value: "6", label: "Other" },
                { value: "2", label: "Power & Energy" },
                { value: "3", label: "Property" },
                { value: "5", label: "Service" },
                { value: "1", label: "Telecom" },
              ]}
              onChange={handleSectorChange}
              disabled={selectedCompanyId?.length > 0}
              value={sectorType}
            />
          )}
        </div>
      </section>
      <section className="mt-6 w-full p-0">
        <Card
          title={
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <div className="">
                  <span className="text-base">ХУДАЛДАН АВАЛТ</span>
                </div>
              </Col>
              <Col span={6}>
                <span className="text-base">ТӨРӨЛ</span>
              </Col>
              <Col span={6}>
                <span className=" mr-10 text-base">ДУНДАЖ ӨДӨР</span>
              </Col>
            </Row>
          }
          className="h-full cursor-default rounded-2xl"
          hoverable
        >
          <Row gutter={16}>
            <Col span={12}>
              <div className="flex gap-6 text-primary-gray">
                {tenderRecordsArray.map(({ type, count, url, label }) => (
                  <RecordBox
                    key={type}
                    type={type}
                    handler={handleTenderType}
                    status={tenderStatus}
                    count={count}
                    url={url}
                    label={label}
                  />
                ))}
              </div>
            </Col>
            <Col span={6} className="border-l-[1.5px] pl-10">
              <div className="flex flex-col gap-4 ">
                <div className="flex gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    Үнийн санал
                  </span>
                  <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center font-medium text-white shadow-md">
                    {rfqTendersCount || 0}
                  </span>
                </div>
                <div className="flex gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    Тендер нээлттэй
                  </span>
                  <span
                    className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                  font-medium text-white
                  "
                  >
                    {announceTypeOpenTendersCount || 0}
                  </span>
                </div>
                <div className="flex gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    Тендер хаалттай
                  </span>
                  <span
                    className="inline-block w-[70px]  rounded-2xl bg-secondary-gray px-6 py-1 text-center
                  font-medium text-white
                  "
                  >
                    {announceTypeClosedTendersCount || 0}
                  </span>
                </div>
              </div>
            </Col>
            <Col span={6} className="border-l-[1.5px] pl-10">
              <div className="flex flex-col gap-4 ">
                <div className="flex justify-between gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    <strong>Зарласан</strong> vs Бүртгэл хаасан
                  </span>
                  <span className="inline-block  w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center font-medium text-white shadow-md">
                    {
                      tendersMiddleDays?.tendersMiddleDays
                        .totalPublishVsRegisterClosedDate
                    }
                  </span>
                </div>
                <div className="flex justify-between gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    <strong>Бүртгэл хаасан</strong> vs Хаасан
                  </span>
                  <span
                    className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                  font-medium text-white
                  "
                  >
                    {
                      tendersMiddleDays?.tendersMiddleDays
                        .totalRegisterVsCloseDate
                    }
                  </span>
                </div>
                <div className="flex justify-between gap-10">
                  <span className="inline-block min-w-[50%] py-1 ">
                    Үнэлгээ хийсэн
                  </span>
                  <span
                    className="inline-block w-[70px]  rounded-2xl bg-secondary-blue px-6 py-1
                  text-center font-medium text-white
                  "
                  >
                    {tendersMiddleDays?.tendersMiddleDays.totalAwardedDate}
                  </span>
                </div>
              </div>
            </Col>
          </Row>
        </Card>

        <div className="mt-6" />

        {currentUser.role === "superadmin" && (
          <>
            <Card
              title={
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <span className="text-base">НИЙЛҮҮЛЭГЧ</span>
                  </Col>
                  <Col span={6}>
                    <span className="text-base">ТӨРӨЛ</span>
                  </Col>
                  <Col span={6}>
                    <span className="text-base">ESG</span>
                  </Col>
                </Row>
              }
              className="cursor-default rounded-2xl"
              hoverable
            >
              <Row gutter={16}>
                <Col span={12}>
                  <div className="flex gap-6 text-primary-gray">
                    {companiesRecordsArray.map(
                      ({ type, count, url, label, cn }) => (
                        <RecordBox
                          key={type}
                          type={type}
                          handler={handlerCompanyType}
                          status={companyType}
                          count={count}
                          url={url}
                          label={label}
                          cn={cn}
                        />
                      ),
                    )}
                  </div>
                </Col>
                <Col span={6} className="border-l-[1.5px]  pl-10">
                  <div className={`flex flex-col gap-4`}>
                    <div className="flex gap-10">
                      <span className="inline-block min-w-[50%] py-1 ">
                        Компани
                      </span>
                      <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                        {totalCompaniesCount || 0}
                      </span>
                    </div>
                    <div className="flex gap-10">
                      <span className="inline-block min-w-[50%] py-1">
                        Хувь хүн
                      </span>
                      <span
                        className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                      >
                        {totalSoleTradersCount || 0}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col span={6} className="border-l-[1.5px] pl-10">
                  <div className="flex flex-col gap-4">
                    <div className="flex gap-10">
                      <span className="inline-block min-w-[50%] py-1 ">
                        Компани
                      </span>
                      <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                        {totalCompaniesEsgCount || 0}
                      </span>
                    </div>
                    <div className="flex gap-10">
                      <span className="inline-block min-w-[50%] py-1">
                        Хувь хүн
                      </span>
                      <span
                        className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                      >
                        {totalSoleTradersEsgCount || 0}
                      </span>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card>

            <div className="mt-6" />
            <Row gutter={[16, 16]}>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="КОМПАНИ"
                  hoverable
                  className="rounded-2xl "
                  onClick={() => navigate("/settings")}
                >
                  <div className="flex gap-6 text-primary-gray ">
                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">
                        {activeBranchCompanies || 0}
                      </p>
                      <span className="ml-2 mt-4">Идэвхтэй</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">
                        {inactiveBranchCompanies || 0}
                      </p>
                      <span className="mt-4">Идэвхгүй</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">
                        {totalBranchCompanies || 0}
                      </p>
                      <span className="mt-4">Нийт</span>
                    </div>
                  </div>
                </Card>
              </Col>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="ХЭРЭГЛЭГЧ"
                  hoverable
                  className="rounded-2xl "
                  onClick={() => navigate("/settings")}
                >
                  <div className="flex gap-6 text-primary-gray">
                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">{superAdminsCount || 0}</p>
                      <span className="ml-2 mt-4">Систем админ </span>
                    </div>

                    <div className="flex flex-col items-center ">
                      <p className="m-0 text-5xl">{adminsCount || 0}</p>
                      <span className="mt-4">Админ</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">{usersCount || 0}</p>
                      <span className="mt-4">Хэрэглэгч</span>
                    </div>

                    <div className="flex flex-col items-center ">
                      <p className="m-0 text-5xl">{totalUsersCount || 0}</p>
                      <span className="mt-4">Нийт</span>
                    </div>
                  </div>
                </Card>
              </Col>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="АНГИЛАЛ"
                  hoverable
                  className="rounded-2xl "
                  onClick={() => navigate("/settings")}
                >
                  <div className="flex gap-6 text-primary-gray">
                    <div className="flex flex-col items-center">
                      <p className="m-0 text-5xl">
                        {categoriesCount?.categoriesCount.totalCategoriesCount}
                      </p>
                      <span className="ml-2 mt-4">Ангилал </span>
                    </div>

                    <div className="flex flex-col items-center ">
                      <p className="m-0 text-5xl">
                        {
                          categoriesCount?.categoriesCount
                            .totalSubCategoriesCount
                        }
                      </p>
                      <span className="mt-4">Дэд ангилал</span>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          </>
        )}
        {currentUser.role === "admin" && (
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card
                title={
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <span className="text-base">НИЙЛҮҮЛЭГЧ</span>
                    </Col>
                    <Col span={6}>
                      <span className="mr-10 text-base">ТӨРӨЛ</span>
                    </Col>
                    <Col span={6}>
                      <span className="text-base">ESG</span>
                    </Col>
                  </Row>
                }
                className="cursor-default rounded-2xl"
                hoverable
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <div className="flex gap-6 text-primary-gray">
                      {companiesRecordsArray.map(
                        ({ type, count, url, label, cn }) => (
                          <RecordBox
                            key={type}
                            type={type}
                            handler={handlerCompanyType}
                            status={companyType}
                            count={count}
                            url={url}
                            label={label}
                            cn={cn}
                          />
                        ),
                      )}
                    </div>
                  </Col>
                  <Col span={6} className="border-l-[1.5px]  pl-10">
                    <div className={`flex flex-col gap-4`}>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1 ">
                          Компани
                        </span>
                        <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                          {totalCompaniesCount || 0}
                        </span>
                      </div>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1">
                          Хувь хүн
                        </span>
                        <span
                          className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                        >
                          {totalSoleTradersCount || 0}
                        </span>
                      </div>
                    </div>
                  </Col>
                  <Col span={6} className="border-l-[1.5px]  pl-10">
                    <div className={`flex flex-col gap-4`}>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1 ">
                          Компани
                        </span>
                        <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                          {totalCompaniesEsgCount || 0}
                        </span>
                      </div>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1">
                          Хувь хүн
                        </span>
                        <span
                          className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                        >
                          {totalSoleTradersEsgCount || 0}
                        </span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
            <Col span={12}>
              <Card
                title={
                  <Row gutter={[16, 16]}>
                    <Col span={6}>
                      <span className="text-base">КОМПАНИ</span>
                    </Col>
                    <Col span={6}>
                      <span className="text-base">ХЭРЭГЛЭГЧ</span>
                    </Col>
                  </Row>
                }
                hoverable
                className="rounded-2xl "
                onClick={() => navigate("/settings")}
              >
                <Row gutter={[16, 16]}>
                  <Col span={6}>
                    <div className="flex gap-6 text-primary-gray ">
                      <div className="flex flex-col items-center">
                        <p className="m-0 text-5xl">
                          {activeBranchCompanies || 0}
                        </p>
                        <span className="ml-2 mt-4">Идэвхтэй</span>
                      </div>
                    </div>
                  </Col>
                  <Col span={6} className="border-l-[1.5px] pl-10">
                    <div className="flex gap-6 text-primary-gray">
                      <div className="flex flex-col items-center ">
                        <p className="m-0 text-5xl">{adminsCount || 0}</p>
                        <span className="mt-4">Админ</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <p className="m-0 text-5xl">{usersCount || 0}</p>
                        <span className="mt-4">Хэрэглэгч</span>
                      </div>

                      <div className="flex flex-col items-center ">
                        <p className="m-0 text-5xl">{totalUsersCount || 0}</p>
                        <span className="mt-4">Нийт</span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        )}

        {currentUser.role === "user" && (
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card
                title={
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <span className="text-base">НИЙЛҮҮЛЭГЧ</span>
                    </Col>
                    <Col span={6}>
                      <span className="mr-10 text-base">ТӨРӨЛ</span>
                    </Col>
                    <Col span={6}>
                      <span className="text-base">ESG</span>
                    </Col>
                  </Row>
                }
                className="cursor-default rounded-2xl"
                loading={companiesQueryLoading}
                hoverable
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <div className="flex gap-6 text-primary-gray">
                      {companiesRecordsArray.map(
                        ({ type, count, url, label, cn }) => (
                          <RecordBox
                            key={type}
                            type={type}
                            handler={handlerCompanyType}
                            status={companyType}
                            count={count}
                            url={url}
                            label={label}
                            cn={cn}
                          />
                        ),
                      )}
                    </div>
                  </Col>
                  <Col span={6} className="border-l-[1.5px]  pl-10">
                    <div className={`flex flex-col gap-4`}>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1 ">
                          Компани
                        </span>
                        <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                          {totalCompaniesCount || 0}
                        </span>
                      </div>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1">
                          Хувь хүн
                        </span>
                        <span
                          className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                        >
                          {totalSoleTradersCount || 0}
                        </span>
                      </div>
                    </div>
                  </Col>
                  <Col span={6} className="border-l-[1.5px]  pl-10">
                    <div className={`flex flex-col gap-4`}>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1 ">
                          Компани
                        </span>
                        <span className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center  font-medium text-white">
                          {totalCompaniesEsgCount || 0}
                        </span>
                      </div>
                      <div className="flex gap-10">
                        <span className="inline-block min-w-[50%] py-1">
                          Хувь хүн
                        </span>
                        <span
                          className="inline-block w-[70px] rounded-2xl bg-secondary-blue px-6 py-1 text-center 
                              font-medium text-white
                              "
                        >
                          {totalSoleTradersEsgCount || 0}
                        </span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        )}
      </section>
    </>
  );
}

const RecordBox = ({ type, handler, status, count, url, label, cn }) => {
  const navigate = useNavigate();
  const activeClassName = "text-secondary-blue";

  return (
    <motion.div className={`flex flex-col items-center`}>
      <motion.p
        whileTap={{ scale: 0.95 }}
        onClick={() => handler(type)}
        className={`m-0 cursor-pointer text-5xl hover:text-secondary-blue ${
          status === type && activeClassName
        } ${cn}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {count || 0}
      </motion.p>
      <motion.span
        className={`mt-4 cursor-pointer  hover:text-secondary-blue`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (url) navigate(`${url}`);
        }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
};

ProcurementDashboard.displayName = "DashboardPage";
