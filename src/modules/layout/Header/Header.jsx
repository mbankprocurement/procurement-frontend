import { Layout } from "antd";
import { Link } from "react-router-dom";
import { SpHorizontalLogo } from "@/assets/logos/sp-horizontal-logo";
import { TopNav } from "@/modules/layout/Navigation/TopNav";
import { UserDropdown } from "@/modules/layout/UserMenu/components/UserDropdown";

export function Header({ currentUser }) {
  if (!currentUser) return null;

  return (
    <Layout.Header className="sticky top-0 z-50 flex w-full items-center border-b border-[#f2f2f2] bg-white">
      <Link to="/">
        <SpHorizontalLogo className="block h-8 max-w-[170px]" />
      </Link>
      <div className="flex w-full items-center justify-between">
        <div className="ml-4 w-full">
          <TopNav currentUser={currentUser} />
        </div>

        <div className="self-end">
          <UserDropdown />
        </div>
      </div>
    </Layout.Header>
  );
}
