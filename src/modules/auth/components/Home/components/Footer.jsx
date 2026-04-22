import {
  TwitterIcon,
  LinkedIn,
  FacebookIcon,
  YoutubeIcon,
  InstagramIcon,
  McsStarBlack,
} from "@/assets/icons";
import { Container } from "@/components/ui/container";

const SOCIAL_LINKS = [
  {
    href: "https://mcs.mn",
    icon: McsStarBlack,
    label: "MCS",
    className: "h-3.5 w-3.5 animate-pulse",
  },
  { href: "https://twitter.com/GroupMCS", icon: TwitterIcon, label: "Twitter" },
  {
    href: "https://www.linkedin.com/company/mcsgroupofficial/",
    icon: LinkedIn,
    label: "LinkedIn",
  },
  {
    href: "https://www.facebook.com/MCSGroupOfficial",
    icon: FacebookIcon,
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/mcsgroupofficial/",
    icon: InstagramIcon,
    label: "Instagram",
  },
  {
    href: "https://www.youtube.com/channel/UClAbNd2ZYBD79zHy1LM_k5A",
    icon: YoutubeIcon,
    label: "YouTube",
  },
];

export function Footer() {
  return (
    <footer className="border-t">
      <Container>
        <div className="flex h-14 flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <span className="text-muted-foreground text-sm font-medium lg:text-base">
            © 2026 М-Си-Эс Холдинг ХХК
          </span>
          <ul className="flex list-none items-end gap-4 p-0">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label, className }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon className={className || "text-foreground h-4 w-4"} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
