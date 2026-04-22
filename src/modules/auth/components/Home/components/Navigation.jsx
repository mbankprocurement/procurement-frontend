import { Link } from "react-router-dom";
import {
  List,
  House,
  FileText,
  CreditCard,
  Phone,
} from "@phosphor-icons/react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { McsStarBlack } from "@/assets/icons";

const NAV_LINKS = [
  { href: "/about-us", label: "Бидний тухай", icon: House },
  { href: "/about-us", label: "Бодлого", icon: FileText },
  { href: "/partnership", label: "Түншлэлийн карт", icon: CreditCard },
  { href: "/contact-us", label: "Холбоо барих", icon: Phone },
];

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <List className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[250px] p-0">
        <nav className="flex h-14 items-center gap-4 border-b px-4">
          <Link to="/">
            <img src="/logoV1.png" className="w-32" alt="Logo" />
          </Link>
        </nav>
        <ul className="flex flex-col gap-1 px-2 py-4">
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <Link
                to={href}
                className="text-foreground hover:bg-muted flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
              >
                <Icon className="size-5" weight="regular" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}

function DesktopNav() {
  return (
    <ul className="hidden items-center gap-6 lg:flex">
      <li>
        <Link to="/" className="flex items-center">
          <McsStarBlack className="h-4 w-4 animate-pulse" />
        </Link>
      </li>
      {NAV_LINKS.map(({ href, label }) => (
        <li key={label}>
          <Link to={href} className="text-sm font-medium transition-colors">
            <span className="text-foreground hover:underline">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Navigation() {
  return (
    <div className="bg-background">
      <Container>
        <nav className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-4 lg:hidden">
            <MobileNav />
            <img src="/logoV1.png" className="w-32" alt="Logo" />
          </div>
          <DesktopNav />
        </nav>
      </Container>
    </div>
  );
}
