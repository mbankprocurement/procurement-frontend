import { useReducer, useEffect, useMemo } from "react";
import { useLazyQuery, useQuery } from "@apollo/client";
import { Row, Col, Card } from "antd";

import {
  CURRENT_BRANCH_COMPANIES as branchCompanyQueries,
  CATEGORIES_COUNT,
} from "../../system/graphql/queries";

import { useAppContext } from "@/app/providers/AppProvider";
import { queries } from "../graphql";

import {
  ACTION_TYPES,
  TENDER_STATUSES,
  COMPANY_STATUSES,
  INITIAL_STATE,
} from "@/modules/dashboard/Components/constants";
import { FilterSection } from "@/modules/dashboard/Components/FilterSection";
import { TenderTypeCard } from "@/modules/dashboard/Components/TenderTypeCard";
import { SupplierCard } from "@/modules/dashboard/Components/SupplierCard";
import { StatItem } from "@/modules/dashboard/Components/StatItem";

function reducer(state, action) {
  const { type, payload } = action;
  if (type === ACTION_TYPES.SET_SECTOR_TYPE)
    return { ...state, sectorType: payload };
  if (type === ACTION_TYPES.SET_TENDER_STATUS)
    return { ...state, tenderStatus: payload };
  if (type === ACTION_TYPES.SET_SELECTED_COMPANY)
    return { ...state, selectedCompanyId: payload };
  if (type === ACTION_TYPES.SET_SELECTED_START_DATE)
    return { ...state, selectedStartDate: payload };
  if (type === ACTION_TYPES.SET_SELECTED_END_DATE)
    return { ...state, selectedEndDate: payload };
  if (type === ACTION_TYPES.SET_COMPANY_TYPE)
    return { ...state, companyType: payload };
  return state;
}

export default function ProcurementDashboard() {
  const { currentUser } = useAppContext();

  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const {
    tenderStatus,
    selectedCompanyId,
    selectedStartDate,
    selectedEndDate,
    companyType,
    sectorType,
  } = state;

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
    variables: { requireEsg: true },
  });

  const { data: { branchCompaniesRecords = {} } = {} } = useQuery(
    queries.branchCompaniesRecords,
    {
      variables: { companyIds: selectedCompanyId, sectorType },
    },
  );

  const [
    userRecordsQuery,
    { data: { usersRecords: usersRecordsDetail = {} } = {} },
  ] = useLazyQuery(queries.usersRecords);
  const { data: branchCompanies } = useQuery(branchCompanyQueries, {
    variables: { status: "active" },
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
    companiesRecordsDetailQuery({ variables: { status: "total" } });
    companiesRecordsDetailQueryEsg({
      variables: { status: "total", requireEsg: true },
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

  const branchCompaniesMap = useMemo(() => {
    return (branchCompanies?.currentBranchCompanies || [])
      .map((company) => ({
        label: company.fullCompanyName,
        value: company._id,
      }))
      .sort((a, b) => a?.label?.localeCompare(b?.label));
  }, [branchCompanies]);

  const companiesRecordsArray = useMemo(() => {
    return currentUser.role !== "superadmin"
      ? COMPANY_STATUSES.filter((item) => item.type === "confirmed")
      : COMPANY_STATUSES;
  }, [currentUser.role]);

  const handleSelect = (value) => {
    dispatch({ type: ACTION_TYPES.SET_SELECTED_COMPANY, payload: value });
    dispatch({ type: ACTION_TYPES.SET_SECTOR_TYPE, payload: "all" });
    setTimeout(() => {
      debouncedQuery();
      tendersMiddleDaysQuery();
      userRecordsQuery();
    }, 200);
  };

  const handleDate = (value) => {
    const format = "YYYY-MM-DD";
    dispatch({
      type: ACTION_TYPES.SET_SELECTED_START_DATE,
      payload: value ? value[0].format(format) : "",
    });
    dispatch({
      type: ACTION_TYPES.SET_SELECTED_END_DATE,
      payload: value ? value[1].format(format) : "",
    });
    setTimeout(() => {
      debouncedQuery();
      tendersMiddleDaysQuery();
    }, 200);
  };

  const handleTenderType = (value) => {
    dispatch({ type: ACTION_TYPES.SET_TENDER_STATUS, payload: value });
    setTimeout(() => debouncedQuery(), 200);
  };

  const handleCompanyType = (value) => {
    dispatch({ type: ACTION_TYPES.SET_COMPANY_TYPE, payload: value });
    companiesRecordsDetailQuery({ variables: { status: value } });
  };

  const handleSectorChange = (value) => {
    dispatch({ type: ACTION_TYPES.SET_SECTOR_TYPE, payload: value });
    dispatch({ type: ACTION_TYPES.SET_SELECTED_COMPANY, payload: [] });
    tendersMiddleDaysQuery();
  };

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

  const companyRecordsMapped = companiesRecordsArray.map((s) => ({
    ...s,
    count: companiesRecords[`${s.type}SuppliersCount`],
  }));

  const isSuperadmin = currentUser.role === "superadmin";
  const isAdmin = currentUser.role === "admin";

  return (
    <>
      <section>
        <FilterSection
          branchCompaniesMap={branchCompaniesMap}
          selectedCompanyId={selectedCompanyId}
          sectorType={sectorType}
          isSuperadmin={isSuperadmin}
          handleDate={handleDate}
          handleSelect={handleSelect}
          handleSectorChange={handleSectorChange}
        />
      </section>

      <section className="mt-6 w-full p-0">
        <TenderTypeCard
          tenderRecords={tenderRecords}
          tenderStatus={tenderStatus}
          handleTenderType={handleTenderType}
          tendersMiddleDays={tendersMiddleDays}
        />

        <div className="mt-6" />

        {isSuperadmin && (
          <>
            <SupplierCard
              recordsArray={companyRecordsMapped}
              companyType={companyType}
              handleCompanyType={handleCompanyType}
              totalCompaniesCount={totalCompaniesCount}
              totalSoleTradersCount={totalSoleTradersCount}
              totalCompaniesEsgCount={totalCompaniesEsgCount}
              totalSoleTradersEsgCount={totalSoleTradersEsgCount}
            />

            <div className="mt-6" />
            <Row gutter={[16, 16]}>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="КОМПАНИ"
                  hoverable
                  className="rounded-2xl"
                  onClick={() => (window.location.href = "/settings")}
                >
                  <div className="text-muted-foreground flex gap-6">
                    <StatItem value={activeBranchCompanies} label="Идэвхтэй" />
                    <StatItem
                      value={inactiveBranchCompanies}
                      label="Идэвхгүй"
                    />
                    <StatItem value={totalBranchCompanies} label="Нийт" />
                  </div>
                </Card>
              </Col>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="ХЭРЭГЛЭГЧ"
                  hoverable
                  className="rounded-2xl"
                  onClick={() => (window.location.href = "/settings")}
                >
                  <div className="text-muted-foreground flex gap-6">
                    <StatItem value={superAdminsCount} label="Систем админ" />
                    <StatItem value={adminsCount} label="Админ" />
                    <StatItem value={usersCount} label="Хэрэглэгч" />
                    <StatItem value={totalUsersCount} label="Нийт" />
                  </div>
                </Card>
              </Col>
              <Col span={24} lg={{ span: 8 }}>
                <Card
                  title="АНГИЛАЛ"
                  hoverable
                  className="rounded-2xl"
                  onClick={() => (window.location.href = "/settings")}
                >
                  <div className="text-muted-foreground flex gap-6">
                    <StatItem
                      value={
                        categoriesCount?.categoriesCount?.totalCategoriesCount
                      }
                      label="Ангилал"
                    />
                    <StatItem
                      value={
                        categoriesCount?.categoriesCount
                          ?.totalSubCategoriesCount
                      }
                      label="Дэд ангилал"
                    />
                  </div>
                </Card>
              </Col>
            </Row>
          </>
        )}

        {isAdmin && (
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <SupplierCard
                recordsArray={companyRecordsMapped}
                companyType={companyType}
                handleCompanyType={handleCompanyType}
                totalCompaniesCount={totalCompaniesCount}
                totalSoleTradersCount={totalSoleTradersCount}
                totalCompaniesEsgCount={totalCompaniesEsgCount}
                totalSoleTradersEsgCount={totalSoleTradersEsgCount}
              />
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
                className="rounded-2xl"
                onClick={() => (window.location.href = "/settings")}
              >
                <Row gutter={[16, 16]}>
                  <Col span={6}>
                    <div className="text-muted-foreground flex gap-6">
                      <StatItem
                        value={activeBranchCompanies}
                        label="Идэвхтэй"
                      />
                    </div>
                  </Col>
                  <Col span={6} className="border-border border-l pl-10">
                    <div className="text-muted-foreground flex gap-6">
                      <StatItem value={adminsCount} label="Админ" />
                      <StatItem value={usersCount} label="Хэрэглэгч" />
                      <StatItem value={totalUsersCount} label="Нийт" />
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
              <SupplierCard
                recordsArray={companyRecordsMapped}
                companyType={companyType}
                handleCompanyType={handleCompanyType}
                totalCompaniesCount={totalCompaniesCount}
                totalSoleTradersCount={totalSoleTradersCount}
                totalCompaniesEsgCount={totalCompaniesEsgCount}
                totalSoleTradersEsgCount={totalSoleTradersEsgCount}
                isLoading={companiesQueryLoading}
              />
            </Col>
          </Row>
        )}
      </section>
    </>
  );
}

ProcurementDashboard.displayName = "DashboardPage";
