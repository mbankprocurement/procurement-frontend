import { NotificationBell } from "@/modules/layout/UserMenu/components/NotificationBell";

import {
  BookIcon,
  MoneyConvert,
  PresentationChart,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from "@/assets/icons";
import { USER_ROLES } from "@/modules/common/consts";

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
    label: displayLabel("Хянах самбар", PresentationChart),
    key: "/supplier-dashboard",
  },
  {
    label: displayLabel("Худалдан авалт", MoneyConvert),
    key: "/suppliers-tenders",
    children: [
      {
        key: "/supplier-tenders",
        label: "Идэвхтэй",
      },
      {
        label: "Миний бүртгүүлсэн",
        key: "/supplier-tenders?status=participated",
      },
      {
        label: "Миний түүх",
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
        label: "Холбоо барих",
        key: "/contact-us",
      },
      {
        label: "Түншлэлийн карт",
        key: "/supplier-partnership-card",
      },
    ],
  },
];

const baseTenderChildren = [
  // {
  //   label: "Шинэ зар нийтлэх",
  //   key: "/tenders/publish",
  // },
  {
    label: "Төлөвлөсөн",
    key: "/tenders?status=create",
  },
  {
    label: "Идэвхтэй",
    key: "/tenders?status=open",
  },
  {
    label: "Бүртгэл хаасан",
    key: "/tenders?status=registerClosed",
  },
  {
    label: "Үнэлгээ хийж байгаа",
    key: "/tenders?status=closed",
  },
  {
    label: "Дахин санал",
    key: "/tenders?status=shortlisted",
  },
  {
    label: "Түүх",
    key: "/tenders?status=awarded",
  },
  {
    label: "Цуцалсан",
    key: "/tenders?status=canceled",
  },
];

const baseSettingsChildren = [
  {
    label: "Имэйл жагсаалт",
    key: "/system/mail-deliveries",
  },
  {
    label: "Имэйл загварууд",
    key: "/system/templates",
  },
  {
    label: "Хэрэглэгч",
    key: "/system/users",
  },
  {
    label: "Ангилал",
    key: "/system/categories",
  },
  {
    label: "Тайлан",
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
      label: displayLabel("Худалдан авалт", MoneyConvert),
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
          label: "Нийлүүлэгчийн жагсаалт",
          key: "/companies",
        },
        {
          label: "Нийлүүлэгчийн үнэлгээ",
          key: "/evaluations",
        },
      ],
    },
    {
      label: displayLabel("Систем", SettingsIcon),
      key: "/system",
      children: settingsChildren,
    },
    {
      label: displayLabel("Бусад", BookIcon),
      key: "others",
      children: [
        {
          label: "Түншлэлийн карт",
          key: "/partnership-card",
        },
        {
          label: "Заавар/гарын авлага",
          key: "rule",
        },
      ],
    },
  ];
};
