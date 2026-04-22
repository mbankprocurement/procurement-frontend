export const authRoutes = [
  {
    path: "/",
    lazy: () => import("./components/Home/Home"),
  },
  {
    path: "about-us",
    lazy: () => import("./components/AboutUs"),
  },
  {
    path: "policy",
    lazy: () => import("./components/Policy"),
  },
  {
    path: "partnership",
    lazy: () => import("./components/Partnership"),
  },
  {
    path: "contact-us",
    lazy: () => import("./components/ContactUs"),
  },
  {
    path: "register",
    lazy: () => import("./pages/Registration"),
  },
  {
    path: "login",
    lazy: () => import("./containers/Login"),
  },
  {
    path: "check-confirmation",
    lazy: () => import("./components/CheckConfirmation"),
  },

  {
    path: "confirm-registration",
    lazy: () => import("./components/ConfirmRegistration"),
  },
  {
    path: "reset-password",
    lazy: () => import("./containers/ResetPassword"),
  },
  {
    path: "pre-confirm-change-mail",
    lazy: () => import("./components/PreConfirmChangeMail"),
  },
  {
    path: "confirm-change-mail",
    lazy: () => import("./components/ConfirmChangeMail"),
  },
  {
    path: "*",
    lazy: () => import("../common/components/NotFoundPage"),
  },
];
