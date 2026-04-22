import { Typography } from "antd";
const { Text } = Typography;

import { readFileUrl } from "../../../common/utils";
import {
  PersonPlaceholderLogoMan,
  PersonPlaceholderLogoWoman,
  PersonPlaceholderEmpty,
  CompanyPlaceholderEmpty,
} from "../../../../assets/avatars/logos";
import { ESG_Icon, VectorStarMCS } from "../../../../assets/icons";

import { TableFormatters } from "../../../common/components/EnhancedTable";
import { MBankBadgeIcon } from "../../../../assets/icons";
import StatusTag from "../registration/components/StatusTag";
import { dateTimeFormat } from "../../../common/consts";
import { commonaltyMapObject } from "../registration/constants";
import { TypographySmall } from "@/components/typography";

// Custom cell renderer for company name with badges
export const CompanyNameCell = ({
  branchType,
  profilePicture,
  isSoleTrader,
  externalInfo,
  basicInfo = {},
  showBadges = true,
  isReadByBuyers = true,
}) => {
  const {
    name = "",
    gender,
    soleTraderWithDisability,
    otherInfo = [],
    commonaltyKind,
  } = basicInfo;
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

  return (
    <div className="flex min-w-fit items-center justify-between gap-2">
      <div className="flex gap-2">
        {TableFormatters.avatar(profileUrl, name, <PlaceholderIcon />)}
        <TypographySmall className="text-foreground flex items-center">
          <Text
            ellipsis={{
              tooltip: (
                <div
                  className={
                    isReadByBuyers ? null : "font-semibold text-[#015EEA]"
                  }
                >
                  <span>{name}</span>{" "}
                  <span>{commonaltyMapObject[commonaltyKind]}</span>
                </div>
              ),
            }}
          >
            <div
              className={isReadByBuyers ? null : "font-semibold text-[#015EEA]"}
            >
              <span>{name}</span>{" "}
              <span>{commonaltyMapObject[commonaltyKind]}</span>
            </div>
          </Text>
        </TypographySmall>
      </div>

      {showBadges && (
        <div className="mr-10 flex flex-1 items-center justify-end gap-2">
          {externalInfo?.mbankActive && (
            <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-[1px]">
              <MBankBadgeIcon className="h-5 w-5" />
            </div>
          )}

          {(soleTraderWithDisability || otherInfo?.length > 0) && (
            <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-1">
              <ESG_Icon />
            </div>
          )}
          {branchType && (
            <div className="flex items-center rounded-[4px] border-[0.5px] border-[#E8E8E8] bg-[#F2F2F2] p-1">
              <VectorStarMCS className="h-3.5 w-3.5" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Custom cell renderer for company status tag
export const CompanyStatusTagCell = ({
  softRejectReason,
  qualificationInfo,
}) => {
  if (softRejectReason) {
    return <StatusTag type="softRejected" />;
  }
  return <StatusTag type={qualificationInfo} />;
};

export const CompanyDateCell = ({ date }) => {
  if (!date) {
    return <div className="text-center">-</div>;
  }

  return <span>{TableFormatters.date(date, dateTimeFormat)}</span>;
};
