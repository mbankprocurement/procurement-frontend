export default [
  {
    path: "/companies",
    lazy: () => import("./components/list/companiesList"),
  },
  {
    path: "/companies/:id",
    lazy: () => import("./containers/registration/BuyerRegContainer"),
  },
  {
    path: "/my-info",
    lazy: () => import("./containers/registration/SupplierRegContainer"),
  },
  {
    path: "/my-info/edit",
    lazy: () => import("./components/registration/create/EditContainer"),
  },
  {
    path: "/my-info/edit/success",
    lazy: () => import("./components/registration/create/EditSuccess"),
  },
];
