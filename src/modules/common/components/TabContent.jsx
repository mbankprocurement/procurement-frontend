import { Suspense } from "react";
import { Loading } from ".";

export default function TabContent({ configs, configKey }) {
  const config = configs[configKey];

  if (!config) {
    return null;
  }

  const { component: Component, suspense, props } = config;

  if (suspense) {
    return (
      <Suspense fallback={<Loading />}>
        <Component {...props} />
      </Suspense>
    );
  }

  return <Component />;
}
