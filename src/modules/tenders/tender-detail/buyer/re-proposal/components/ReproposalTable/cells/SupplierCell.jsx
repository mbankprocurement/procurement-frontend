import { Link } from "react-router-dom";
import { TableFormatters } from "@/modules/common/components/EnhancedTable";
import { commonaltyMapObject } from "@/modules/companies/components/registration/constants";
import { readFileUrl } from "@/modules/common/utils";
import { CompanyPlaceholderEmpty } from "@/assets/avatars/logos";
import { CompanyNameCell } from "@/modules/companies/components/list/TableCells";

/**
 * Cell component for displaying supplier info with avatar and link
 */
export const SupplierCell = ({ supplier }) => {
  const { _id, basicInfo, profilePicture, externalInfo } = supplier;

  console.log(externalInfo);
  const commonaltyKind = commonaltyMapObject[basicInfo?.commonaltyKind];

  const avatarUrl = profilePicture?.[0] ? readFileUrl(profilePicture[0]) : null;

  return (
    <div>
      <Link to={`/companies/${_id}`} className="text-black">
        <CompanyNameCell {...supplier} />
        {/* <div className="flex gap-2">
          {TableFormatters.avatar(
            avatarUrl,
            basicInfo?.name,
            <CompanyPlaceholderEmpty />,
          )}
          {basicInfo?.name} {commonaltyKind}
        </div> */}
      </Link>
    </div>
  );
};
