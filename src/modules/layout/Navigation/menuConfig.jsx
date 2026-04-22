import { NotificationBell } from "@/modules/layout/UserMenu/components/NotificationBell";
import { USER_ROLES } from "@/modules/common/consts";
import {
  ClockIcon,
  ChartPieSliceIcon,
  SuitcaseSimpleIcon,
  UsersIcon,
  GearIcon,
  SquaresFourIcon,
  EnvelopeIcon,
  FileTextIcon,
  UserIcon,
  FolderIcon,
  BookIcon,
  StarIcon,
  ActivityIcon,
  ListMagnifyingGlassIcon,
  ArrowCounterClockwiseIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import {
  CalendarCheckIcon,
  ClockCounterClockwiseIcon,
  PlusIcon,
} from "@phosphor-icons/react/dist/ssr";

const displayLabel = (label, Icon) => {
  return (
    <div className="flex items-center gap-1">
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {label}
    </div>
  );
};

const supplierMenuItems = [
  {
    label: displayLabel("Хянах самбар", ChartPieSliceIcon),
    key: "/supplier-dashboard",
  },
  {
    label: displayLabel("Худалдан авалт", SuitcaseSimpleIcon),
    key: "/suppliers-tenders",
    children: [
      {
        key: "/supplier-tenders",
        label: displayLabel("Идэвхтэй", ActivityIcon),
      },
      {
        label: displayLabel("Миний бүртгүүлсэн", FileTextIcon),
        key: "/supplier-tenders?status=participated",
      },
      {
        label: displayLabel("Миний түүх", ClockCounterClockwiseIcon),
        key: "/supplier-tenders?status=awarded",
      },
    ],
  },
  {
    label: <NotificationBell />,
    key: "/notifications",
  },
  {
    label: displayLabel("Миний мэдээлэл", UserIcon),
    key: "/my-info",
  },
  {
    label: displayLabel("Бусад", BookIcon),
    key: "/others",
    children: [
      {
        label: displayLabel("Холбоо барих", EnvelopeIcon),
        key: "/contact-us",
      },
      {
        label: displayLabel("Түншлэлийн карт", StarIcon),
        key: "/supplier-partnership-card",
      },
    ],
  },
];

const baseTenderChildren = [
  {
    label: displayLabel("Зар нийтлэх", PlusIcon),
    key: "/tenders/publish",
    className: "border-b border-border/50 pb-1 mb-1",
  },
  {
    label: displayLabel("Төлөвлөсөн", ClockIcon),
    key: "/tenders?status=create",
  },
  {
    label: displayLabel("Идэвхтэй", ActivityIcon),
    key: "/tenders?status=open",
  },
  {
    label: displayLabel("Бүртгэл хаасан", CalendarCheckIcon),
    key: "/tenders?status=registerClosed",
  },
  {
    label: displayLabel("Үнэлгээ хийж байгаа", ListMagnifyingGlassIcon),
    key: "/tenders?status=closed",
  },

  {
    label: displayLabel("Дахин санал", ArrowCounterClockwiseIcon),
    key: "/tenders?status=shortlisted",
  },
  {
    label: displayLabel("Түүх", ClockCounterClockwiseIcon),
    key: "/tenders?status=awarded",
  },
  {
    label: displayLabel("Цуцалсан", XCircleIcon),
    key: "/tenders?status=canceled",
  },
];

const baseSettingsChildren = [
  {
    label: displayLabel("Имэйл жагсаалт", EnvelopeIcon),
    key: "/system/mail-deliveries",
  },
  {
    label: displayLabel("Имэйл загварууд", FileTextIcon),
    key: "/system/templates",
  },
  {
    label: displayLabel("Хэрэглэгч", UserIcon),
    key: "/system/users",
  },
  {
    label: displayLabel("Ангилал", FolderIcon),
    key: "/system/categories",
  },
  {
    label: displayLabel("Тайлан", FileTextIcon),
    key: "/system/reports",
  },
];

const adminUserSettingsKeys = [
  "/system/users",
  "/system/categories",
  "/system/reports",
];

export const buildMenu = (user) => {
  if (user.isSupplier) {
    return supplierMenuItems;
  }

  let tenderChildren = baseTenderChildren;
  let settingsChildren = baseSettingsChildren;

  if (user.role === USER_ROLES.ADMIN || user.role === USER_ROLES.USER) {
    settingsChildren = baseSettingsChildren.filter((item) =>
      adminUserSettingsKeys.includes(item.key),
    );
  }

  return [
    {
      label: displayLabel("Хянах самбар", ChartPieSliceIcon),
      key: "/",
    },
    {
      label: displayLabel("Худалдан авалт", SuitcaseSimpleIcon),
      key: "tenders",
      children: tenderChildren,
    },
    {
      label: <NotificationBell />,
      key: "/notifications",
    },
    {
      label: displayLabel("Нийлүүлэгч", UsersIcon),
      key: "/company",
      children: [
        {
          label: displayLabel("Нийлүүлэгчийн жагсаалт", UsersIcon),
          key: "/companies",
        },
        {
          label: displayLabel("Нийлүүлэгчийн үнэлгээ", UsersIcon),
          key: "/evaluations",
        },
      ],
    },
    {
      label: displayLabel("Систем", GearIcon),
      key: "/system",
      children: settingsChildren,
    },
    {
      label: displayLabel("Бусад", SquaresFourIcon),
      key: "others",
      children: [
        {
          label: displayLabel("Түншлэлийн карт", StarIcon),
          key: "/partnership-card",
        },
        {
          label: displayLabel("Заавар/гарын авлага", BookIcon),
          key: "rule",
        },
      ],
    },
  ];
};
