import { Typography } from "antd";
import {
  CompanyPlaceholderEmpty,
  PersonPlaceholderEmpty,
  PersonPlaceholderLogoMan,
  PersonPlaceholderLogoWoman,
} from "../../../assets/avatars/logos";
import { TableFormatters } from "../../common/components/EnhancedTable";
import { readFileUrl } from "../../common/utils";
import { commonaltyMapObject } from "./registration/constants";
import { ESG_Icon, MBankBadgeIcon, VectorStarMCS } from "../../../assets/icons";

const { Text } = Typography;

export const CompanyAvatar = ({ company }) => {
  const { profilePicture, isSoleTrader, basicInfo } = company;
  const { gender, name } = basicInfo;
  const profileUrl = readFileUrl(profilePicture?.[0]) ?? "";

  // Decide on which icon to use
  const genderToIconMap = {
    man: PersonPlaceholderLogoMan,
    woman: PersonPlaceholderLogoWoman,
    default: PersonPlaceholderEmpty,
  };

  // If sole trader, pick gender-based icon, otherwise use company icon.
  const PlaceholderIcon = isSoleTrader
    ? genderToIconMap[gender] || genderToIconMap.default
    : CompanyPlaceholderEmpty;

  return TableFormatters.avatar(profileUrl, name, <PlaceholderIcon />);
};

export const getCompanyPlaceholderIcon = (company) => {
  const { isSoleTrader, basicInfo } = company;

  if (!isSoleTrader) {
    return CompanyPlaceholderEmpty;
  }

  const genderIcons = {
    man: PersonPlaceholderLogoMan,
    woman: PersonPlaceholderLogoWoman,
    default: PersonPlaceholderEmpty,
  };
  return genderIcons[basicInfo.gender] || genderIcons.default;
};

export const CompanyNameAndCommonalty = ({ company, isReadByBuyers }) => {
  const { basicInfo = {} } = company;
  return (
    <Text
      ellipsis={{
        tooltip: (
          <>
            <span>{basicInfo.name}</span>{" "}
            <span>{commonaltyMapObject[basicInfo.commonaltyKind]}</span>
          </>
        ),
      }}
    >
      <span className={`${!isReadByBuyers ? "font-semibold" : ""}`}>
        {basicInfo.name}
      </span>{" "}
      <span className={`${!isReadByBuyers ? "font-semibold" : ""}`}>
        {commonaltyMapObject[basicInfo.commonaltyKind]}
      </span>
    </Text>
  );
};

export const CompanyMbankBadge = () => {
  return (
    <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-[1px]">
      <MBankBadgeIcon className="h-5 w-5" />
    </div>
  );
};

export const CompanyESGIcon = () => {
  return (
    <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-1">
      <ESG_Icon />
    </div>
  );
};

export const CompanyBranchType = () => {
  return (
    <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-1">
      <VectorStarMCS className="h-3.5 w-3.5" />
    </div>
  );
};

const genderToIconMap = {
  man: PersonPlaceholderLogoMan,
  woman: PersonPlaceholderLogoWoman,
  default: PersonPlaceholderEmpty,
};

// If sole trader, pick gender-based icon, otherwise use company icon.

export const CompanyPlaceholderIcon = ({ company }) => {
  const { isSoleTrader, basicInfo } = company;

  const PlaceholderIcon = isSoleTrader
    ? genderToIconMap[basicInfo.gender] || genderToIconMap.default
    : CompanyPlaceholderEmpty;

  return <PlaceholderIcon />;
};
