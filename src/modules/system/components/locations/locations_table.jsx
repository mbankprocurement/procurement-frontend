import { useSearchParams } from "react-router-dom";
import { Skeleton, Tooltip } from "antd";
import { useState, useCallback, lazy } from "react";

import {
  EnhancedTable,
  FilterDropdown,
  Paginator,
} from "../../../common/components";
import {
  useTableColumns,
  getFilterSearchProps,
} from "../../../common/components/EnhancedTable";
import { useCompaniesWithLocations } from "../../hooks/locations/use_queries";
import { useLocations } from "../../hooks/locations/use_queries";

import { useAppContext } from "@/app/providers/AppProvider";

const EditLocation = lazy(() => import("./edit_location"));

const CompaniesCell = ({ companies }) => {
  let result = companies;
  const additionalCompanies = [];

  const remainderCompanies = companies.length - 2;

  if (companies.length > 2) {
    result = companies.slice(0, 2);
    additionalCompanies.push(...companies.slice(2));
  }

  return (
    <div className="flex gap-2">
      <div className="flex gap-2">
        {result.map(({ fullCompanyName }) => (
          <span
            key={fullCompanyName}
            className="rounded-lg bg-[#F2F2F2] px-2 py-0.5 text-xs"
          >
            {fullCompanyName}
          </span>
        ))}
      </div>
      {remainderCompanies > 0 && (
        <Tooltip
          placement="topRight"
          styles={{
            root: {
              maxWidth: "700px",
            },
          }}
          title={
            <div className="text-justify text-sm leading-[22px] text-white">
              {additionalCompanies.map(({ fullCompanyName }, index) => (
                <span key={fullCompanyName}>
                  {fullCompanyName}
                  {index !== additionalCompanies.length - 1 ? ", " : ""}
                </span>
              ))}
            </div>
          }
        >
          <span className="rounded-lg bg-[#F2F2F2] px-2 py-0.5 align-middle text-xs">
            {`+${remainderCompanies} ...`}
          </span>
        </Tooltip>
      )}
    </div>
  );
};

const CompaniesFilters = (props) => {
  const { data, loading } = useCompaniesWithLocations();

  const filterOptions = data?.companiesWithLocations?.map((company) => {
    return {
      label: company.fullCompanyName,
      value: company._id,
    };
  });

  const extendedProps = {
    ...props,
    filters: filterOptions,
  };

  return (
    <Skeleton className="h-[330px] w-[390px]" loading={loading} active>
      <FilterDropdown {...extendedProps} />
    </Skeleton>
  );
};

const getColumns = (searchParams) => {
  return [
    {
      title: "Компани",
      render: ({ companies }) => {
        return <CompaniesCell companies={companies} />;
      },
      ellipsis: true,
      width: 450,
      fixed: "left",
      key: "companies",
      filterDropdown: (props) => <CompaniesFilters {...props} />,
      defaultFilteredValue: searchParams.getAll("companies"),
    },
    {
      title: "Барилга",
      // render: ({ address }) => {
      //   return <span className="truncate">{address.apartment}</span>;
      // },

      render: ({ address }) => {
        return (
          <Tooltip
            styles={{
              root: {
                maxWidth: "700px",
              },
            }}
            title={address.apartment}
          >
            <div className="truncate text-nowrap">{address.apartment}</div>
          </Tooltip>
        );
      },
      width: 300,
      ...getFilterSearchProps(
        {
          searchKey: "apartment",
        },
        searchParams,
      ),
    },
    {
      title: "Баг, хороо",
      render: ({ address }) => {
        return address.khoroo.name;
      },
      width: 205,
      ...getFilterSearchProps(
        {
          searchKey: "khoroo",
        },
        searchParams,
      ),
    },
    {
      title: "Сум, дүүрэг",
      render: ({ address }) => {
        return address.district.name;
      },
      width: 205,
      ...getFilterSearchProps(
        {
          searchKey: "district",
        },
        searchParams,
      ),
    },
    {
      title: "Аймаг, хот",
      render: ({ address }) => {
        return address.city.name;
      },
      width: 205,
      ...getFilterSearchProps(
        {
          searchKey: "city",
        },
        searchParams,
      ),
    },
  ];
};

export default function LocationsTable() {
  const [searchParams] = useSearchParams();
  const [locationData, setLocationData] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);

  const page = parseInt(searchParams.get("page"), 10) || 1;
  const perPage = parseInt(searchParams.get("perPage"), 10) || 20;
  const sortField = searchParams.get("sortField") || "apartment";
  const sortDirection = searchParams.get("sortDirection") || "ascend";

  const companies = searchParams.getAll("companies");
  const apartment = searchParams.get("apartment");
  const khoroo = searchParams.get("khoroo");
  const district = searchParams.get("district");
  const city = searchParams.get("city");
  const status = searchParams.get("status");

  const variables = {
    companies,
    apartment,
    khoroo,
    district,
    city,
    status,
    page,
    perPage,
    sortField,
    sortDirection,
  };

  const { locationsData, loading, error } = useLocations({
    variables,
  });

  const { results, pagination } = locationsData || {};

  const columns = useTableColumns(getColumns(searchParams), {
    searchParams,
    showIndex: true,
  });

  const { currentUser } = useAppContext();

  const handleOnRowClick = useCallback(
    (location) => {
      if (currentUser.role !== "superadmin") {
        return;
      }
      setLocationData(location);
      setModalOpen(true);
    },
    [currentUser],
  );

  if (error) {
    return (
      <p className="flex h-screen w-screen items-center justify-center text-red-500">
        Алдаа гарлаа
      </p>
    );
  }

  return (
    <>
      <EnhancedTable
        columns={columns}
        data={results}
        scroll={{ x: 1400 }}
        loading={loading}
        totalItems={pagination?.total || 0}
        renderPagination={(total) => <Paginator total={total} />}
        onRowClick={handleOnRowClick}
      />
      {modalOpen && (
        <EditLocation
          open={modalOpen}
          setOpen={setModalOpen}
          locationData={locationData}
        />
      )}
    </>
  );
}
