import { MBankBadgeIcon, VectorStarMCS } from "../../../../../assets/icons";
import { branchCompaniesObjectMap } from "../../../consts";
import StatusTag from "./StatusTag";

function MCSBadge({ branchInfo }) {
  const branchType = branchCompaniesObjectMap[branchInfo];
  if (!branchType) return null;

  return (
    <div
      className="rounded-lg bg-white px-1 py-0.5"
      style={{ boxShadow: "0px 0px 2px 0px #0000001F" }}
    >
      <div className="flex items-center gap-x-1">
        <div className="rounded border-[0.5px] border-[#E8E8E8] bg-[#F5F5F5]">
          <div className="flex h-4 w-4 items-center justify-center">
            <VectorStarMCS className="h-[10px] w-[10px]" />
          </div>
        </div>

        <BadgeText text={branchType} />
      </div>
    </div>
  );
}

function MbankBadge() {
  const BADGE_TEXT = "Данстай";

  return (
    <div
      className="rounded-lg bg-white px-1 py-0.5"
      style={{ boxShadow: "0px 0px 2px 0px #0000001F" }}
    >
      <div className="flex items-center gap-x-1">
        <MBankBadgeIcon className="h-4 w-4" />
        <BadgeText text={BADGE_TEXT} />
      </div>
    </div>
  );
}

function BadgeText({ text }) {
  return <span className="text-xs leading-[20px] text-[#000000]">{text}</span>;
}

export function SupplierBadges({ data }) {
  return (
    <div className="flex gap-x-2">
      <StatusTag type={data.qualificationInfo} />
      <MCSBadge branchInfo={data.branchType} />
      <ShowMbank data={data} />
    </div>
  );
}

const ShowMbank = ({ data }) => {
  const hasMbankAccount = data.externalInfo?.mbankActive;
  return hasMbankAccount ? <MbankBadge /> : null;
};
