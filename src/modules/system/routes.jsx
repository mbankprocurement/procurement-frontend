export default [
  {
    path: "/system/templates",
    lazy: () => import("./containers/templates/Templates"),
  },
  {
    path: "/system/mail-deliveries",
    lazy: () => import("./containers/MailDeliveries"),
  },
  {
    path: "/system/categories",
    lazy: () => import("./categories_tab_configs"),
  },

  {
    path: "/system/users",
    lazy: () => import("./users_tab_configs"),
  },
];
