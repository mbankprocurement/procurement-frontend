import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { queries } from "../../graphql";
import { generateVariables } from "../../utils";
import {
  useTableColumns,
  EnhancedTable,
} from "../../../common/components/EnhancedTable";
import { Paginator } from "../../../common/components";
import {
  CompanyDateCell,
  CompanyNameCell,
  CompanyStatusTagCell,
} from "./TableCells";

export const CompaniesTable = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { data = {}, loading } = useQuery(queries.COMPANIES_LIST, {
    variables: generateVariables(searchParams),
  });

  const columns = useTableColumns(
    [
      {
        title: "Төрөл",
        dataIndex: "typeOfCompany",
        filters: [
          {
            text: "Компани",
            value: "company",
          },
          {
            text: "Хувь хүн",
            value: "soleTrader",
          },
        ],
        defaultFilteredValue: searchParams.getAll("typeOfCompany"),
        width: 180,
      },
      {
        key: "basicInfo.name",
        title: "Нийлүүлэгч",
        sorter: true,
        render: (record) => {
          return <CompanyNameCell {...record} />;
        },
      },
      {
        key: "basicInfo.registrationNumber",
        title: "Регистр",
        render: ({ basicInfo }) => basicInfo.registrationNumber,
        sorter: true,
        width: 120,
      },
      ...(searchParams.get("filter") === "changed"
        ? [
            {
              title: "Төлөв",
              render: (record) => <CompanyStatusTagCell {...record} />,
              width: 100,
            },
          ]
        : []),

      ...(searchParams.get("filter") !== "pending"
        ? [
            {
              key: "lastModifiedByAdminDate",
              title: "Баталгаажсан",
              render: ({ lastModifiedByAdminDate }) => (
                <CompanyDateCell date={lastModifiedByAdminDate} />
              ),
              sorter: true,
              width: 240,
            },
          ]
        : []),

      {
        key: "lastModifiedBySupplierDate",
        title: "Шинэчилсэн",
        render: ({ lastModifiedBySupplierDate }) => (
          <CompanyDateCell date={lastModifiedBySupplierDate} />
        ),
        sorter: true,
        width: 240,
      },
    ],
    {
      showIndex: true,
      searchParams,
    },
  );

  const handleRowClick = ({ _id }) => {
    navigate(`/companies/${_id}`);
  };

  return (
    <EnhancedTable
      columns={columns}
      data={data?.companiesList?.results || []}
      loading={loading}
      rowKey="_id"
      onRowClick={handleRowClick}
      totalItems={data?.companiesList?.pagination?.total || 0}
      renderPagination={(total) => <Paginator total={total} />}
      scroll={{ x: 1400 }}
    />
  );
};
