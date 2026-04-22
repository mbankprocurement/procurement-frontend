import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Layout } from "antd";
import nProgress from "nprogress";
import { useEffect } from "react";

import { useAppContext } from "@/app/providers/AppProvider";
import {
  useCheckPermission,
  useIdleTimeout,
} from "@/modules/layout/UserMenu/hooks";
import { logOut } from "@/modules/layout/providers/authProvider";
import { Header } from "@/modules/layout/Header";
import { Container } from "@/components/ui/container";

const IDLE_TIMEOUT_MS = 60 * 60 * 1000;

nProgress.configure({
  ease: "ease",
  speed: 500,
  trickle: true,
  trickleSpeed: 100,
});

export function AppLayout() {
  const { pathname } = useLocation();
  const { currentUser } = useAppContext();

  useCheckPermission(currentUser);
  useIdleTimeout({
    onIdle: logOut,
    timeout: IDLE_TIMEOUT_MS,
  });

  useEffect(() => {
    nProgress.start();
    nProgress.done();
  }, [pathname]);

  return (
    <Layout className="site-layout">
      <Header currentUser={currentUser} />
      <Layout.Content className="bg-background">
        <Outlet />
      </Layout.Content>
      <ScrollRestoration />
    </Layout>
  );
}

export { AppLayout as Component };
