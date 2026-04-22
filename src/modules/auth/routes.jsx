import ErrorPage from "@/app/ErrorPage";

export const authRoutes = [
  {
    path: "/",
    errorElement: <ErrorPage />,
    lazy: () => import("./components/Home"),
  },
  {
    path: "about-us",
    lazy: () => import("./components/AboutUs"),
    errorElement: <ErrorPage />,
  },
  {
    path: "policy",
    lazy: () => import("./components/Policy"),
    errorElement: <ErrorPage />,
  },
  {
    path: "partnership",
    lazy: () => import("./components/Partnership"),
    errorElement: <ErrorPage />,
  },
  {
    path: "contact-us",
    lazy: () => import("./components/ContactUs"),
    errorElement: <ErrorPage />,
  },
  {
    path: "register",
    lazy: () => import("./containers/Registration"),
    errorElement: <ErrorPage />,
  },
  {
    path: "check-confirmation",
    lazy: () => import("./components/CheckConfirmation"),
    errorElement: <ErrorPage />,
  },
  {
    path: "login",
    lazy: () => import("./containers/Login"),
    errorElement: <ErrorPage />,
  },
  {
    path: "confirm-registration",
    lazy: () => import("./components/ConfirmRegistration"),
    errorElement: <ErrorPage />,
  },
  {
    path: "reset-password",
    lazy: () => import("./containers/ResetPassword"),
    errorElement: <ErrorPage />,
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
