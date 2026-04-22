import { lazy, Suspense, useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { NuqsAdapter } from "nuqs/adapters/react-router/v6";

import { authRoutes } from "@/modules/auth/routes";
import { Loading } from "@/modules/common/components";
import tenderRoutes from "@/modules/tenders/routes";
import companiesRoutes from "@/modules/companies/routes";
import systemRoutes from "@/modules/system/routes.jsx";
import dashboardRoutes from "@/modules/dashboard/routes";
import otherRoutes from "@/modules/others/routes";
import reportsPages from "@/modules/reports/routes";
import notificationRoutes from "@/modules/notifications/routes";
import evaluationsRoutes from "@/modules/evaluations/routes";
import "@/styles/nprogress.css";
import { useAppContext } from "@/app/providers/AppProvider";

import { Component as DashboardContainer } from "@/modules/dashboard/Components/DashobardContainer.jsx";

export default function App({ loading, error }) {
  const { currentUser } = useAppContext();

  if (loading) {
    return <Loading />;
  }
  if (error) {
    const SomethingWrongPage = lazy(
      () => import("@/modules/common/components/SomethingWrongPage"),
    );
    return (
      <Suspense>
        <SomethingWrongPage />
      </Suspense>
    );
  }

  const childrenRoutes = [
    ...dashboardRoutes,
    ...otherRoutes,
    ...tenderRoutes,
    ...companiesRoutes,
    ...systemRoutes,
    ...reportsPages,
    ...notificationRoutes,
    ...evaluationsRoutes,
    {
      path: "*",
      lazy: () => import("@/modules/common/components/NotFoundPage"),
    },
  ];

  const mainRoutes = [
    {
      path: "/",
      lazy: () => import("@/modules/layout/AppLayout.jsx"),

      children: [
        {
          index: true,
          element: <DashboardContainer />,
        },
        ...childrenRoutes,
        {
          path: "/permission-denied",
          element: "permission denied",
        },
      ],
    },
  ];

  const router = useMemo(
    () => createBrowserRouter(currentUser ? mainRoutes : authRoutes),
    [currentUser],
  );

  return (
    <NuqsAdapter>
      <RouterProvider router={router} fallbackElement={<Loading />} />
    </NuqsAdapter>
  );
}
