import { Link } from "react-router-dom";
import { Divider } from "antd";
import { AngleRight } from "@assets/icons";
import { readFileUrl } from "@modules/common/utils";

import TenderCardFooter from "./TenderCardFooter";

export default function TenderCard({ tender, showStatus }) {
  const { _id, tenderName, subscriber, registerDate, responseStatus } = tender;
  const avatarUrl = readFileUrl(subscriber?.profilePicture);

  return (
    <div className="rounded-lg border border-[#E9EAEB] bg-white p-2">
      <Link to={`/supplier-tenders/${_id}`} rel="noopener noreferrer">
        <div className="flex h-full items-center gap-2">
          <div className="h-8 w-8">
            <img className="h-full w-full rounded-full" src={avatarUrl} />
          </div>
          <div className="flex w-full flex-col">
            <span className="text-xs leading-5 text-[#616161]">
              {subscriber.fullCompanyName}
            </span>
            <div className="flex gap-1.5">
              <span className="font-medium text-[#2A2A2A]">{tenderName}</span>
            </div>
          </div>
          <div className="ml-2 flex justify-end">
            <AngleRight className="h-[18px] w-[18px] text-[#717680]" />
          </div>
        </div>
      </Link>

      <Divider className="my-2.5" />

      <TenderCardFooter
        status={showStatus ? responseStatus : null}
        registerDate={registerDate}
      />
    </div>
  );
}
