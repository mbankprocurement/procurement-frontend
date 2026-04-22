import { useSearchParams } from "react-router-dom";
import { useTableSearch } from "../../../common/components/EnhancedTable";
import { sectorTypeMap, branchTypeMap } from "../../consts";
import {
  CompaniesSectorFilter,
  CompaniesBranchTypeFilter,
  CompaniesNameCell,
} from "../../components/companies/CompaniesTableCells";
import { Highlighter } from "../../../common/components";

export const useCompaniesTableColumns = () => {
  const [searchParams] = useSearchParams();
  return [
    {
      title: "Компани",
      key: "fullCompanyName",
      width: 370,
      fixed: "left",
      ellipsis: true,

      render: ({ fullCompanyName, profilePicture }) => (
        <CompaniesNameCell
          fullCompanyName={fullCompanyName}
          profilePicture={profilePicture}
        />
      ),
      ...useTableSearch({
        searchKey: "fullCompanyName",
      }),
    },
    {
      title: "Товч нэр",
      key: "minifiedId",
      render: ({ minifiedId }) => (
        <Highlighter textToHighlight={minifiedId} searchWordsKey="minifiedId" />
      ),

      ...useTableSearch({
        searchKey: "minifiedId",
      }),
    },
    {
      title: "Регистр",
      key: "ebarimtApiInformations.registrationNumber",
      render: ({ ebarimtApiInformations }) => (
        <Highlighter
          textToHighlight={ebarimtApiInformations.registrationNumber}
          searchWordsKey="registrationNumber"
        />
      ),
      ...useTableSearch({
        searchKey: "registrationNumber",
      }),
    },
    {
      title: "Хамаарах салбар",
      key: "sectorType",
      render: ({ sectorType }) => sectorTypeMap[sectorType],
      filterDropdown: (props) => <CompaniesSectorFilter {...props} />,
      defaultFilteredValue: searchParams.getAll("sectorType"),
    },
    {
      title: "Харилцан хамаарал",
      key: "branchType",
      render: ({ branchType }) => branchTypeMap[branchType],
      filterDropdown: (props) => <CompaniesBranchTypeFilter {...props} />,
      defaultFilteredValue: searchParams.getAll("branchType"),
    },
  ];
};
