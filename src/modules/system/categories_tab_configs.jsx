import { Tabs } from "antd";
import { useSearchParams } from "react-router-dom";
import { lazy } from "react";

import { CountBadge, Loading, StickyContainer } from "../common/components";
import { Suspense } from "react";
import { useMemo } from "react";
import { useCategoriesCounts } from "./hooks/use-categories.js";
import { useCallback } from "react";
import { useTotalUnits } from "./hooks/use_units.js";

const TabItemLabel = ({ label, count }) => {
  return (
    <div className="flex gap-1">
      <span>{label}</span>
      <CountBadge count={count} />
    </div>
  );
};

const DEFAULT_TAB_KEY = "categories";

const TAB_CONFIG = {
  categories: {
    component: lazy(() => import("./pages/Categories.jsx")),
    hasStatusTabs: false,
    countKey: "systemUsersCounts",
    suspense: true,
  },
  units: {
    component: lazy(() => import("./components/units/units_table.jsx")),
    hasStatusTabs: false,
    countKey: "brachCompaniesCounts",
    suspense: true,
  },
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

const CategoriesCounts = () => {
  const { data } = useCategoriesCounts();
  const totalCategoriesCounts =
    data?.totalCategoriesCount + data?.totalSubCategoriesCount;
  return <TabItemLabel label="Ангилал" count={totalCategoriesCounts} />;
};

const UnitsCount = () => {
  const { data } = useTotalUnits();
  return <TabItemLabel label="Хэмжих нэгж" count={data} />;
};

function SystemCategoriesTabs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const tabItems = [
    {
      key: "categories",
      label: <CategoriesCounts />,
    },
    {
      key: "units",
      label: <UnitsCount />,
    },
  ];

  const activeKey = useMemo(
    () => searchParams.get("key") || DEFAULT_TAB_KEY,
    [searchParams],
  );

  const handleTabChange = useCallback(
    (activeKey) => {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("key", activeKey);
      setSearchParams(newParams);
    },
    [searchParams, setSearchParams],
  );

  return (
    <div className="min-h-[calc(100vh-var(--nav-height))] bg-white">
      <StickyContainer classNames="top-16" scrollThreshold={24}>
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

        {/* {shouldShowStatusTabs && (
          <div className="border-b px-[50px] py-4">
            <div className="flex items-center justify-between">
              {shouldShowStatusTabs && (
                <StatusFilters {...currentActiveCounts} />
              )}
              <ActionButton activeKey={activeKey} />
            </div>
          </div>
        )} */}
      </StickyContainer>
      <TabContent activeKey={activeKey} counts={{}} />
    </div>
  );
}

export { SystemCategoriesTabs as Component };
