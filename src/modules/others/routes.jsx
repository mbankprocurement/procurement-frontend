export default [
  {
    path: "/supplier-partnership-card",
    lazy: () => import("./containers/SupplierPartnerShip"),
  },

  {
    path: "/contact-us",
    lazy: () => import("./components/ContactUs"),
  },
  {
    path: "/partnership-card",
    lazy: () => import("../partnership_card/components/companies"),
  },
  {
    path: "pre-confirm-change-mail",
    lazy: () => import("../auth/components/PreConfirmChangeMail"),
  },
  {
    path: "confirm-change-mail",
    lazy: () => import("../auth/components/ConfirmChangeMail"),
  },
];
