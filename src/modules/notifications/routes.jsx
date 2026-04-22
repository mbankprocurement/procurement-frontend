export default [
  {
    path: "/notifications",
    lazy: () => {
      return import("./components/Notifications");
    },
  },
];
