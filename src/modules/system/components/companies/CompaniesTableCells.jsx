import { FilterDropdown, Highlighter } from "../../../common/components";
import { branchTypeOptions, sectorOptions } from "../../consts";
import { readFileUrl } from "../../../common/utils";
import { TableFormatters } from "../../../common/components/EnhancedTable";
import { CompanyPlaceholderEmpty } from "../../../../assets/avatars/logos";

export const CompaniesSectorFilter = (props) => {
  const extendedProps = {
    ...props,
    filters: sectorOptions,
    searchable: false,
    className: "w-[200px]",
  };

  return <FilterDropdown {...extendedProps} />;
};

export const CompaniesBranchTypeFilter = (props) => {
  const extendedProps = {
    ...props,
    filters: branchTypeOptions,
    searchable: false,
    className: "w-[200px]",
  };

  return <FilterDropdown {...extendedProps} />;
};

export const CompaniesNameCell = ({ fullCompanyName, profilePicture }) => {
  const profileUrl = profilePicture ? readFileUrl(profilePicture) : null;

  return (
    <div className="flex gap-2">
      {TableFormatters.avatar(
        profileUrl,
        fullCompanyName,
        <CompanyPlaceholderEmpty />,
      )}
      <Highlighter
        textToHighlight={fullCompanyName}
        searchWordsKey="fullCompanyName"
      />
    </div>
  );
};
