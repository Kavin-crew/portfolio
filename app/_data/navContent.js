import {
  HomeIcon,
  UserIcon,
  PhoneIcon,
  TrophyIcon,
  CodeBracketIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/solid";

const iconClass =
  "h-7 w-7 p-1.5 fill-(--icon-primary) rounded-lg bg-(--icon-bg) border border-(--icon-border) shrink-0 transition text-(--icon-primary)";

export const ICONS = {
  userIcon: <UserIcon className={iconClass} />,
  arrowUp: <ArrowTrendingUpIcon className={iconClass} />,
  trophyIcon: <TrophyIcon className={iconClass} />,
  codeBracketIcon: <CodeBracketIcon className={iconClass} />,
  phoneIcon: <PhoneIcon className={iconClass} />,
};

// Navigation Items
export const navItems = [
  {
    name: "About",
    link: "/",
    icon: ICONS.userIcon,
  },
  {
    name: "Timeline",
    link: "/timeline",
    icon: ICONS.arrowUp,
  },
  {
    name: "Achievements",
    link: "/achievements",
    icon: ICONS.trophyIcon,
  },
  // {
  //   name: "Projects",
  //   link: "/projects",
  //   icon: ICONS.codeBracketIcon,
  // },
  {
    name: "Contact",
    link: "#contact",
    icon: ICONS.phoneIcon,
  },
];
