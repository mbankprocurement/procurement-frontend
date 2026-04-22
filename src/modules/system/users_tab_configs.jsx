import { Tabs } from "antd";
import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo, Suspense, lazy } from "react";

import { useAppContext } from "@/app/providers/AppProvider";
import {
  CountBadge,
  Loading,
  StickyContainer,
} from "../common/components/index.jsx";
import useSystemUsersCounts from "./hooks/users/useSystemUsersCounts.jsx";
import useBranchCompaniesCounts from "./hooks/companies/useBranchCompaniesCounts.jsx";
import { StatusFilters } from "./status_filters.jsx";
import { ActionButton } from "./action_buttons.jsx";
import { useTotalLocations } from "./hooks/locations/use_queries.js";

const TabItemLabel = ({ label, count }) => {
  return (
    <div className="flex gap-1">
      <span>{label}</span>
      <CountBadge count={count} />
    </div>
  );
};

const LocationsCount = () => {
  const { data } = useTotalLocations();
  return <TabItemLabel label="Байршил" count={data} />;
};

const useTabItems = (userCount, companiesCount) => {
  const { currentUser } = useAppContext();

  let items = [
    {
      key: "users",
      label: <TabItemLabel label="Хэрэглэгч" count={userCount} />,
    },
    {
      key: "companies",
      label: <TabItemLabel label="Компани" count={companiesCount} />,
    },
    {
      key: "phone_list",
      label: "Утасны жагсаалт",
    },
    {
      key: "company_locations",
      label: <LocationsCount />,
    },
  ];

  if (currentUser.role === "admin") {
    items = items.filter((item) => item.key !== "companies");
  }

  if (currentUser.role === "user") {
    items = items.filter(
      (item) => item.key === "phone_list" || item.key === "company_locations",
    );
  }

  return items;
};

const DEFAULT_TAB_KEY = "phone_list";

const ADMIN_TABS = ["users", "phone_list", "company_locations"];
const USER_TABS = ["phone_list", "company_locations"];

const ALL_TABS = {
  superadmin: ["companies", "users", "phone_list", "company_locations"],
  admin: ADMIN_TABS,
  user: USER_TABS,
};

const TabContent = ({ activeKey, counts }) => {
  const config = TAB_CONFIG[activeKey];

  if (!config) {
    return null;
  }

  const { component: Component, suspense } = config;

  if (suspense) {
    return (
      <Suspense fallback={<Loading />}>
        <Component counts={counts} />
      </Suspense>
    );
  }

  return <Component counts={counts} />;
};

const TAB_CONFIG = {
  users: {
    component: lazy(() => import("./components/users/UsersTable.jsx")),
    hasStatusTabs: true,
    hasActions: true,
    countKey: "systemUsersCounts",
    suspense: true,
  },
  companies: {
    component: lazy(() => import("./components/companies/CompaniesTable.jsx")),
    hasStatusTabs: true,
    hasActions: true,
    countKey: "brachCompaniesCounts",
    suspense: true,
  },
  phone_list: {
    component: lazy(() => import("./components/users/ContactInfoTable.jsx")),
    hasStatusTabs: false,
    hasActions: false,
    suspense: true,
  },
  company_locations: {
    component: lazy(() => import("./components/locations/locations_table.jsx")),
    hasStatusTabs: false,
    hasActions: true,
    suspense: true,
  },
};

function SystemUsersTabs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { systemUsersCounts } = useSystemUsersCounts();
  const { brachCompaniesCounts } = useBranchCompaniesCounts();

  const tabItems = useTabItems(
    systemUsersCounts?.active,
    brachCompaniesCounts?.active,
  );

  const activeKey = useMemo(
    () => searchParams.get("key") || DEFAULT_TAB_KEY,
    [searchParams],
  );
  // Memoize tab configuration
  const tabConfig = useMemo(() => TAB_CONFIG[activeKey], [activeKey]);

  // Memoize counts object
  const counts = useMemo(
    () => ({
      systemUsersCounts,
      brachCompaniesCounts,
    }),
    [systemUsersCounts, brachCompaniesCounts],
  );

  // Memoize active tab counts
  const currentActiveCounts = useMemo(() => {
    return tabConfig?.countKey ? counts[tabConfig.countKey] : null;
  }, [tabConfig, counts]);

  const shouldShowStatusTabs = tabConfig?.hasStatusTabs;
  const shouldShowActions = tabConfig?.hasActions;

  const handleTabChange = useCallback(
    (activeKey) => {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("status", "active");
      newParams.set("key", activeKey);
      setSearchParams(newParams);
    },
    [searchParams, setSearchParams],
  );

  const { currentUser } = useAppContext();

  const usersAllowedTabs = ALL_TABS[currentUser.role];
  if (!usersAllowedTabs.includes(activeKey)) {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-var(--nav-height))] bg-white">
      <StickyContainer classNames="top-16 z-10 bg-white" scrollThreshold={24}>
        <Tabs
          activeKey={searchParams.get("key") || DEFAULT_TAB_KEY}
          items={tabItems}
          tabBarStyle={{
            paddingLeft: "50px",
            paddingRight: "50px",
            marginBottom: "0px",
          }}
          onChange={handleTabChange}
        />

        {(shouldShowStatusTabs || shouldShowActions) && (
          <div className="mt-4 px-[50px]">
            <div className="flex items-center">
              {shouldShowStatusTabs && (
                <div className="w-full">
                  <StatusFilters {...currentActiveCounts} />
                </div>
              )}
              {shouldShowActions && (
                <div className="flex w-full justify-end">
                  <ActionButton activeKey={activeKey} />
                </div>
              )}
            </div>
          </div>
        )}
      </StickyContainer>

      <div className="mt-4 px-[50px]">
        <TabContent activeKey={activeKey} counts={counts} />
      </div>
    </div>
  );
}

export { SystemUsersTabs as Component };
