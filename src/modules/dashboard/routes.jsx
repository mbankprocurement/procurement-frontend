export default [
  {
    path: "/buyer-dashboard",
    lazy: () => {
      return import("./Components/DashobardContainer");
    },
  },
  {
    path: "/supplier-dashboard",
    lazy: () => import("./pages/supplier-dashboard"),
  },
];
