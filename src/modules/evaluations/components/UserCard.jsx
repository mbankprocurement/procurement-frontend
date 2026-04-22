import { Avatar } from "antd";
import { MailIcon, PhoneIcon } from "./icons";
import { readFileUrl } from "../../common/utils";

export default function UserCard({ user }) {
  const {
    profilePicture,
    firstName,
    lastName,
    position,
    responsibleCompanies,
    phoneNumber,
    email,
  } = user;
  const username = `${lastName[0]}. ${firstName}`;
  const fullCompanyName = responsibleCompanies[0].fullCompanyName;

  const avatarUrl = readFileUrl(profilePicture);

  return (
    <div className="absolute left-5 top-5 z-50 hidden min-w-[400px] hover:block group-hover/item:block">
      <div className="flex gap-4 rounded-xl border bg-white p-4 shadow-lg">
        <Avatar
          className="min-h-[50px] min-w-[50px]"
          shape="circle"
          src={avatarUrl}
        />
        <div className="flex flex-col">
          <span className="font-bold">{username}</span>
          <span>{position}</span>
          <span>{fullCompanyName}</span>
          <span className="mt-2 flex items-center gap-2">
            <PhoneIcon className="text-[12px] font-bold" />
            <a href={`tel:${phoneNumber}`} target="_blank" rel="noreferrer">
              {phoneNumber}
            </a>
          </span>
          <span className="mt-1 flex items-center gap-2">
            <MailIcon className="text-[12px] font-bold" />
            <a href={`mailto:${email}`} target="_blank" rel="noreferrer">
              {email}
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
