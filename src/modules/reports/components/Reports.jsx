import { useState } from "react";
import { Card, Select, DatePicker, Button, Form, Table, Skeleton } from "antd";
import { DownloadOutlined, EyeOutlined } from "@ant-design/icons";
import { useQuery } from "@apollo/client";
import dayjs from "dayjs";
import locale from "antd/es/date-picker/locale/mn_MN";
import "dayjs/locale/mn";

import client from "@/lib/apollo-client";
import { CURRENT_BRANCH_COMPANIES } from "../../system/graphql/queries";
import { queries } from "../graphql";
import { useAppContext } from "@/app/providers/AppProvider";

import { Loading, exportFile, Alert } from "../../common/components";
import {
  supplierTendersColumns,
  supplierTendersDetailColumns,
  supplierRegisterColumns,
  supplierSoleRegisterColumns,
  buyerTenderColumns,
  supplierReportsOptions,
  options,
} from "../consts";

const { RangePicker } = DatePicker;
const currentYear = dayjs().year();
const calendarStartDate = `${currentYear}-01-01`;
const calendarEndDate = `${currentYear}-12-31`;
const defaultDate = [dayjs(calendarStartDate), dayjs(calendarEndDate)];

export function Component() {
  const { currentUser } = useAppContext();
  const [startDate, setStartDate] = useState(calendarStartDate);
  const [endDate, setEndDate] = useState(calendarEndDate);
  const [suppliersOptions, setSuppliersOptions] = useState();
  const [supplierReportType, setSupplierReportType] = useState(null);
  const [supplierForm] = Form.useForm();
  const [buyerForm] = Form.useForm();
  const [tableLoading, setTableLoading] = useState(false);

  const [scrollX, setScrollX] = useState(4000);

  const [tableData, setTableData] = useState([]);
  const [columns, setColumns] = useState([]);

  const { data, loading } = useQuery(CURRENT_BRANCH_COMPANIES);
  const { data: companiesQuery, loading: companiesQueryLoading } = useQuery(
    queries.SUPPLIERS_FOR_REPORT,
  );

  if (loading || companiesQueryLoading) {
    return <Loading />;
  }

  const soleTradersData = companiesQuery?.suppliers_for_report.filter(
    ({ basicInfo }) => basicInfo.registrationNumber?.length === 10,
  );

  const companiesData = companiesQuery?.suppliers_for_report.filter(
    ({ basicInfo }) => basicInfo.registrationNumber?.length === 7,
  );

  let soleTradersMap = soleTradersData?.map((item) => ({
    value: item._id,
    label: item.basicInfo.name,
  }));

  let companiesMap = companiesData?.map((item) => ({
    value: item._id,
    label: item.basicInfo.name,
  }));

  const companiesHashMapRoot = {
    company: companiesMap,
    soleTrader: soleTradersMap,
  };

  const branchCompaniesMap = data?.currentBranchCompanies?.map((item) => ({
    value: item._id,
    label: item.fullCompanyName,
  }));

  const companiesOptions = [
    { value: "all", label: "Бүгд" },
    ...branchCompaniesMap,
  ];

  const handleSupplierExport = ({
    supplierReportType,
    supplierCompanyType,
    selectedSupplierIds,
  }) => {
    const variables = {
      reportType: supplierReportType,
      supplierType: supplierCompanyType,
      supplierIds: selectedSupplierIds,
      startDate,
      endDate,
    };

    switch (supplierReportType) {
      case "supplier-registration":
        exportFile({
          query: queries.EXPORT_SUPPLIERS_REGISTER,
          variables,
        });
        break;
      case "supplier-registration-esg":
        exportFile({
          query: queries.EXPORT_SUPPLIERS_REGISTER_ESG,
          variables,
        });
        break;
      case "supplier-summary":
        exportFile({
          query: queries.EXPORT_SUPPLIERS_TENDERS,
          variables,
        });
        break;
      case "supplier-detail":
        exportFile({
          query: queries.EXPORT_SUPPLIERS_TENDERS_DETAIL,
          variables,
        });
        break;
      default: {
        console.log("default");
      }
    }
  };

  function handleCompanyTypeSelect(value) {
    const newOption = [
      { value: "all", label: "Бүгд" },
      ...companiesHashMapRoot[value],
    ];
    setSuppliersOptions(newOption);
    supplierForm.setFieldValue("selectedSupplierIds", []);
  }

  const commonRules = [
    {
      required: true,
      message: "Тус талбарыг заавал сонгоно уу.",
    },
  ];

  const handleBuyerExport = (values) => {
    const { buyerReportType, buyerId } = values;

    switch (buyerReportType) {
      case "open":
        exportFile({
          query: queries.EXPORT_BUYERS_ACTIVE_TENDERS,
          variables: {
            reportType: buyerReportType,
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      case "registerClosed":
        exportFile({
          query: queries.EXPORT_BUYERS_ACTIVE_TENDERS,
          variables: {
            reportType: buyerReportType,
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      case "closed":
        exportFile({
          query: queries.EXPORT_BUYERS_ACTIVE_TENDERS,
          variables: {
            reportType: buyerReportType,
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      case "awarded":
        exportFile({
          query: queries.EXPORT_BUYERS_ACTIVE_TENDERS,
          variables: {
            reportType: buyerReportType,
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      case "tender-summary":
        exportFile({
          query: queries.EXPORT_BUYERS_TENDERS,
          variables: {
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      case "tender-detail":
        exportFile({
          query: queries.EXPORT_BUYERS_TENDERS_DETAIL,
          variables: {
            buyerIds: buyerId,
            startDate,
            endDate,
          },
        });
        break;
      default: {
        console.log("default");
      }
    }
  };

  const handleDate = (value) => {
    const format = "YYYY-MM-DD";
    const startDate = value ? value[0].format(format) : "";
    const endDate = value ? value[1].format(format) : "";
    setStartDate(startDate);
    setEndDate(endDate);
  };

  function handleSupplierPreview() {
    supplierForm
      .validateFields()
      .then(
        ({ selectedSupplierIds, supplierCompanyType, supplierReportType }) => {
          if (
            supplierReportType === "supplier-summary" ||
            supplierReportType === "supplier-detail"
          ) {
            setScrollX(1500);
          }

          setTableLoading(true);
          let query = queries.PREVIEW_SUPPLIERS_REGISTER;
          if (supplierReportType === "supplier-summary") {
            query = queries.PREVIEW_SUPPLIERS_TENDER;
            setColumns(supplierTendersColumns);
          } else if (supplierReportType === "supplier-detail") {
            query = queries.PREVIEW_SUPPLIERS_TENDER_DETAIL;
            setColumns(supplierTendersDetailColumns);
          } else if (supplierReportType === "supplier-registration-esg") {
            query = queries.PREVIEW_SUPPLIERS_REGISTER_ESG;
          }

          client
            .query({
              query,
              fetchPolicy: "network-only",
              variables: {
                reportType: supplierReportType,
                supplierType: supplierCompanyType,
                supplierIds: selectedSupplierIds,
                startDate,
                endDate,
              },
            })
            .then((res) => {
              setTableLoading(false);
              const key = Object.keys(res.data)[0];
              if (supplierCompanyType === "company") {
                setColumns(supplierRegisterColumns);
              } else if (supplierCompanyType === "soleTrader") {
                setColumns(supplierSoleRegisterColumns);
              }
              setTableData(res.data[key]);
            })
            .catch((err) => {
              setTableLoading(false);
              Alert.error(err.message);
            });
        },
      );
  }

  function handleBuyerPreview() {
    buyerForm
      .validateFields()
      .then(({ buyerReportType, buyerId }) => {
        setTableLoading(true);
        let query = queries.PREVIEW_BUYERS_ACTIVE_TENDERS;
        if (buyerReportType === "tender-summary") {
          query = queries.PREVIEW_BUYERS_TENDERS;
        } else if (buyerReportType === "tender-detail") {
          query = queries.PREVIEW_BUYERS_TENDERS;
        }

        client
          .query({
            query,
            fetchPolicy: "network-only",
            variables: {
              reportType: buyerReportType,
              buyerIds: buyerId,
              startDate,
              endDate,
            },
          })
          .then((res) => {
            setTableLoading(false);
            const key = Object.keys(res.data)[0];
            const data = res.data[key];
            setTableData(data);
            setColumns(buyerTenderColumns);
          })
          .catch((err) => {
            Alert.error(err.message);
            setTableLoading(false);
          });
      })
      .catch((err) => {
        Alert.error(err);
      });
  }

  return (
    <div>
      <Card>
        <RangePicker
          locale={locale}
          defaultValue={defaultDate}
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
        <div className="flex flex-col">
          <Form onFinish={handleBuyerExport} form={buyerForm}>
            <div className="flex-1">
              <h3>Худалдан авалтын тайлан</h3>
              <div className="flex w-full gap-2 ">
                <Form.Item
                  name="buyerReportType"
                  rules={commonRules}
                  className="w-full"
                >
                  <Select options={options} className="w-full" />
                </Form.Item>
                <Form.Item
                  name="buyerId"
                  rules={commonRules}
                  getValueFromEvent={(value) => {
                    if (value.includes("all")) {
                      return ["all"];
                    }
                    return value;
                  }}
                  className="w-full"
                >
                  <Select
                    className="w-full"
                    options={companiesOptions}
                    optionFilterProp="label"
                    mode="multiple"
                  />
                </Form.Item>
              </div>
              <div className="h-6" />
              <div className="flex justify-end gap-2">
                <Button
                  icon={<EyeOutlined />}
                  onClick={handleBuyerPreview}
                  loading={tableLoading}
                >
                  Харах
                </Button>
                <Button
                  icon={<DownloadOutlined />}
                  type="primary"
                  htmlType="submit"
                >
                  Татах
                </Button>
              </div>
            </div>
          </Form>

          {currentUser.role === "superadmin" && (
            <Form onFinish={handleSupplierExport} form={supplierForm}>
              <div className="flex-1">
                <h3>Нийлүүлэгчийн тайлан</h3>
                <div className="flex w-full gap-2">
                  <Form.Item
                    name="supplierReportType"
                    rules={commonRules}
                    className="w-full"
                  >
                    <Select
                      options={supplierReportsOptions}
                      onChange={(value) => {
                        setSupplierReportType(value);
                        supplierForm.setFieldValue(
                          "supplierCompanyType",
                          "company",
                        );
                        supplierForm.setFieldValue("selectedSupplierIds", []);
                        if (
                          ![
                            "supplier-registration",
                            "supplier-registration-esg",
                          ].includes(value)
                        ) {
                          return setSuppliersOptions([
                            { value: "all", label: "Бүгд" },
                            ...companiesHashMapRoot["company"],
                            ...companiesHashMapRoot["soleTrader"],
                          ]);
                        } else {
                          return setSuppliersOptions([
                            { value: "all", label: "Бүгд" },
                            ...companiesHashMapRoot["company"],
                          ]);
                        }
                      }}
                    />
                  </Form.Item>
                  {[
                    "supplier-registration",
                    "supplier-registration-esg",
                  ].includes(supplierReportType) && (
                    <Form.Item
                      name="supplierCompanyType"
                      rules={commonRules}
                      className="w-full"
                    >
                      <Select
                        placeholder="Төрөл сонгох"
                        onChange={handleCompanyTypeSelect}
                        options={[
                          {
                            value: "company",
                            label: "Компани",
                          },
                          {
                            value: "soleTrader",
                            label: "Хувь хүн",
                          },
                        ]}
                      />
                    </Form.Item>
                  )}
                  {supplierReportType !== "supplier-registration-esg" && (
                    <Form.Item
                      name="selectedSupplierIds"
                      rules={commonRules}
                      getValueFromEvent={(value) => {
                        if (value.includes("all")) {
                          return ["all"];
                        }
                        return value;
                      }}
                      className="w-full"
                    >
                      <Select
                        optionFilterProp="label"
                        mode="multiple"
                        placeholder="Нийлүүлэгч сонгох"
                        options={suppliersOptions}
                      />
                    </Form.Item>
                  )}
                </div>
                <div className="h-6" />
                <div className="flex justify-end gap-2">
                  <Button
                    icon={<EyeOutlined />}
                    onClick={handleSupplierPreview}
                    loading={tableLoading}
                  >
                    Харах
                  </Button>
                  <Button
                    icon={<DownloadOutlined />}
                    type="primary"
                    htmlType="submit"
                  >
                    Татах
                  </Button>
                </div>
              </div>
            </Form>
          )}
        </div>
        <div className="h-6" />
        {tableLoading ? (
          <Skeleton loading={tableLoading} />
        ) : (
          <Table
            dataSource={tableData}
            columns={columns}
            rowKey={(record) => record._id}
            scroll={{
              x: scrollX,
            }}
            pagination={{
              position: ["bottomCenter"],
            }}
          />
        )}
      </Card>
    </div>
  );
}
