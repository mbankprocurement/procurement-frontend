import { Link } from "react-router-dom";
import { SpHorizontalLogo } from "@/assets/logos/sp-horizontal-logo";
import { TopNav } from "@/modules/layout/Navigation/TopNav";
import { UserDropdown } from "@/modules/layout/UserMenu/components/UserDropdown";
import { Container } from "@/components/ui/container";

export function Header({ currentUser }) {
  if (!currentUser) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#f2f2f2] bg-white">
      <Container fluid className="flex h-16 items-center">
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
      </Container>
    </header>
  );
}
