import { Dropdown, Switch, Avatar } from "antd";
import { useState, lazy, Suspense, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { readFileUrl } from "@/modules/common/utils";
import {
  CompanyPlaceholderEmpty,
  PersonPlaceholderEmpty,
  PersonPlaceholderLogoMan,
  PersonPlaceholderLogoWoman,
} from "@/assets/avatars/logos";
import { AngleDown, EyeSlashIcon, LogOutIcon, UserIcon } from "@/assets/icons";
import { logOut } from "@/modules/layout/providers/authProvider";
import { useProfilePicQuery } from "@/modules/layout/UserMenu/hooks/useProfilePicQuery";
import { useAppContext } from "@/app/providers/AppProvider";

const LazyDrawer = lazy(
  () => import("@/modules/layout/UserMenu/components/ProfileDrawer"),
);

function PlaceholderAvatar({ data }) {
  if (!data.isSupplier) {
    return <PersonPlaceholderEmpty className="h-8 w-8 rounded-full" />;
  }

  if (data.gender === "woman") {
    return <PersonPlaceholderLogoWoman className="h-8 w-8 rounded-full" />;
  }

  if (data.gender === "man") {
    return <PersonPlaceholderLogoMan className="h-8 w-8 rounded-full" />;
  }

  if (data.isSoleTrader) {
    return <PersonPlaceholderEmpty className="h-8 w-8 rounded-full" />;
  }

  return <CompanyPlaceholderEmpty className="h-8 w-8 rounded-full" />;
}

function AccountName({ currentUser }) {
  const { username, role = "supplier" } = currentUser;

  const roleMap = {
    superadmin: "Систем админ",
    admin: "Админ",
    user: "Хэрэглэгч",
    supplier: "Нийлүүлэгч",
  };

  return (
    <div className="flex flex-col justify-center gap-0.5">
      <span className="text-nowrap text-xs font-medium text-[#2A2A2A]">
        {username}
      </span>
      <span className="text-xs text-[#949494]">{roleMap[role]}</span>
    </div>
  );
}

function AccountPicture({ currentUser }) {
  const { data, loading } = useProfilePicQuery();

  if (loading) {
    return null;
  }

  const profilePicture = data?.currentUserProfilePic || {};

  if (Object.keys(profilePicture).length === 0) {
    return <PlaceholderAvatar data={currentUser} />;
  }

  const profilePicUrl = readFileUrl(profilePicture);

  return <Avatar src={profilePicUrl} alt="Profile" size={32} />;
}

export function UserDropdown() {
  const [searchParams] = useSearchParams();
  const defaultOpen = searchParams.has("emailConfirmed");
  const [open, setOpen] = useState(defaultOpen);

  const { currentUser, priceHidden, setPriceHidden } = useAppContext();

  const items = useMemo(
    () => [
      {
        key: "1",
        label: <div role="button">Профайл</div>,
        icon: <UserIcon />,
        onClick: () => setOpen(true),
      },
      !currentUser.isSupplier && {
        key: "2",
        label: (
          <div className="flex justify-between">
            <span>Үнэ нуух</span>
            <Switch value={priceHidden} onChange={(e) => setPriceHidden(e)} />
          </div>
        ),
        icon: <EyeSlashIcon />,
      },

      {
        key: "3",
        label: (
          <span className="text-[#D92D20]" role="button">
            Системээс гарах
          </span>
        ),
        icon: <LogOutIcon />,
        onClick: () => logOut(),
      },
    ],
    [priceHidden, setPriceHidden],
  );

  const handleOpenChange = (nextOpen) => {
    if (!nextOpen) {
      setOpen(false);
    }
  };

  return (
    <div className="flex h-[64px] cursor-pointer items-center">
      <Dropdown
        menu={{ items }}
        trigger={["click"]}
        onOpenChange={handleOpenChange}
        arrow
        rootClassName="w-[260px]"
      >
        <div className="flex h-8 cursor-pointer gap-2">
          <AccountPicture currentUser={currentUser} />
          <AccountName currentUser={currentUser} />
          <div className="ml-1 flex items-center">
            <AngleDown className="h-4 w-4 text-[#11111173]" />
          </div>
        </div>
      </Dropdown>

      {open && (
        <Suspense fallback={null}>
          <LazyDrawer open={open} setOpen={setOpen} currentUser={currentUser} />
        </Suspense>
      )}
    </div>
  );
}
