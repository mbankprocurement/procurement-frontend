import { Skeleton, Tooltip } from "antd";

import { FilterDropdown, Highlighter } from "../../../common/components";
import { readFileUrl } from "../../../common/utils";
import { TableFormatters } from "../../../common/components/EnhancedTable";
import { PersonPlaceholderEmpty } from "../../../../assets/avatars/logos";
import { useBranchCompanyOptions } from "../../hooks/companies/useBranchCompanyOptions";
import { systemRoles } from "../../consts";
import { useAppContext } from "@/app/providers/AppProvider";

export const UsersCompanyFilter = (props) => {
  const { options, loading } = useBranchCompanyOptions();

  const extendedProps = {
    ...props,
    filters: options,
  };

  return (
    <Skeleton className="h-[330px] w-[390px]" loading={loading} active>
      <FilterDropdown {...extendedProps} />
    </Skeleton>
  );
};

export const UsersRoleFilter = (props) => {
  const { currentUser } = useAppContext();

  let roles = systemRoles;

  if (currentUser.role !== "superadmin") {
    roles = roles.filter(({ value }) => value !== "superadmin");
  }

  const extendedProps = {
    ...props,
    filters: roles,
    searchable: false,
    className: "w-[200px]",
  };

  return <FilterDropdown {...extendedProps} />;
};

export const UsersNameCell = ({ firstName, lastName, profilePicture }) => {
  const profileUrl = profilePicture ? readFileUrl(profilePicture) : null;
  const firstCharOfLastName = lastName.charAt(0);
  const fullName = `${firstCharOfLastName}. ${firstName}`;

  return (
    <div className="flex gap-2">
      {TableFormatters.avatar(profileUrl, fullName, <PersonPlaceholderEmpty />)}
      <Highlighter textToHighlight={fullName} searchWordsKey="firstName" />
    </div>
  );
};

export const UsersCompaniesCell = ({ responsibleCompanies }) => {
  let result = responsibleCompanies;
  const additionalCompanies = [];

  const remainderCompanies = responsibleCompanies.length - 1;

  if (responsibleCompanies.length > 1) {
    result = responsibleCompanies.slice(0, 1);
    additionalCompanies.push(...responsibleCompanies.slice(1));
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
            body: {
              width: 500,
            },
          }}
          title={
            <div className="text-justify text-sm leading-[22px] text-white">
              {additionalCompanies.map(
                ({ fullCompanyName }, index) =>
                  `${fullCompanyName}${index !== additionalCompanies.length - 1 ? ", " : ""}`,
              )}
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
