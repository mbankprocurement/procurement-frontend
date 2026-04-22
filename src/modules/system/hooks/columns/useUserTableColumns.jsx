import { useSearchParams } from "react-router-dom";

import {
  TableFormatters,
  useTableSearch,
} from "../../../common/components/EnhancedTable";
import {
  UsersNameCell,
  UsersCompanyFilter,
  UsersRoleFilter,
  UsersCompaniesCell,
} from "../../components/users/UsersTableCells";
import { roles } from "../../consts";
import { Highlighter } from "../../../common/components";

export const useUserTableColumns = (filterKeys) => {
  const [searchParams] = useSearchParams();

  let columns = [
    {
      title: "Нэр",
      key: "firstName",
      width: 180,
      fixed: "left",
      ellipsis: true,
      render: (record) => <UsersNameCell {...record} />,
      ...useTableSearch({
        searchKey: "firstName",
      }),
    },
    {
      title: "Компани",
      width: 320,
      key: "responsibleCompanies",
      render: ({ responsibleCompanies }) => (
        <UsersCompaniesCell responsibleCompanies={responsibleCompanies} />
      ),
      filterDropdown: (props) => <UsersCompanyFilter {...props} />,
      defaultFilteredValue: searchParams.getAll("responsibleCompanies"),
    },

    {
      title: "Албан тушаал",
      render: ({ position }) => (
        <Highlighter textToHighlight={position} searchWordsKey="position" />
      ),
      width: 300,
      key: "position",
      ellipsis: {
        showTitle: true,
      },
      ...useTableSearch({
        searchKey: "position",
      }),
    },
    {
      title: "Утас",
      render: ({ phoneNumber }) => (
        <Highlighter
          textToHighlight={phoneNumber}
          searchWordsKey="phoneNumber"
        />
      ),
      width: 130,
      key: "phoneNumber",
      ...useTableSearch({
        searchKey: "phoneNumber",
      }),
    },
    {
      title: "Имэйл",
      render: ({ email }) => (
        <Highlighter textToHighlight={email} searchWordsKey="email" />
      ),
      ellipsis: {
        showTitle: true,
      },
      width: 220,
      key: "email",
      ...useTableSearch({
        searchKey: "email",
      }),
    },
    {
      title: "Систем эрх",
      render: ({ role }) => roles[role],
      width: 140,
      key: "role",
      filterDropdown: (props) => <UsersRoleFilter {...props} />,
      defaultFilteredValue: searchParams.getAll("role"),
    },
    {
      title: "Сүүлд нэвтэрсэн",
      align: "center",
      render: ({ lastLoginDate }) => TableFormatters.date(lastLoginDate),
      width: 160,
      key: "lastLoginDate",
    },
  ];

  if (Array.isArray(filterKeys) && filterKeys.length > 0) {
    columns = columns.filter(({ key }) => !filterKeys.includes(key));
  }

  return columns;
};
