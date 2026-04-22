import { Radio, Card } from "antd";
import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { CountBadge } from "@common/components";
import TabContent from "@common/components/TabContent";

import {
  useParticipatedSuppliersCount,
  useInvitedSuppliersCount,
} from "@/modules/tenders/hooks/detail/useSuppliers";

const InvitedSuppliersTable = React.lazy(
  () => import("./InvitedSuppliersTable"),
);

const ParticipatedSuppliersTable = React.lazy(
  () => import("./ParticipatedSuppliersTable"),
);

const CountBadgeWithHook = ({ useCountHook }) => {
  const { count, loading, error } = useCountHook();

  if (error || loading) {
    return null;
  }

  return <CountBadge count={count} />;
};

const RadioGroup = ({ filterKey }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const options = [
    {
      value: "invited",
      label: (
        <div className="flex items-center gap-2">
          <span>Урилга илгээсэн</span>
          <CountBadgeWithHook useCountHook={useInvitedSuppliersCount} />
        </div>
      ),
    },
    {
      value: "participated",
      label: (
        <div className="flex items-center gap-2">
          <span>Бүртгүүлсэн</span>
          <CountBadgeWithHook useCountHook={useParticipatedSuppliersCount} />
        </div>
      ),
    },
  ];

  const handleRadio = (e) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("filter", e.target.value);
    newParams.delete("page");
    newParams.delete("perPage");
    setSearchParams(newParams, {
      replace: true,
    });
  };

  return (
    <Radio.Group
      buttonStyle="solid"
      optionType="button"
      options={options}
      value={filterKey}
      onChange={handleRadio}
    />
  );
};

const useFilterKey = () => {
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    return searchParams.get("filter") || "participated";
  }, [searchParams]);
};

export default function TenderParticipation({ tenderDetail }) {
  const filterKey = useFilterKey();

  const TAB_CONFIG = useMemo(
    () => ({
      invited: {
        component: InvitedSuppliersTable,
        suspense: true,
      },
      participated: {
        component: ParticipatedSuppliersTable,
        suspense: true,
        props: {
          tenderDetail,
        },
      },
    }),
    [tenderDetail],
  );

  return (
    <Card
      classNames={{
        body: "p-4",
      }}
    >
      <RadioGroup filterKey={filterKey} />
      <div className="mt-4">
        <TabContent configs={TAB_CONFIG} configKey={filterKey} />
      </div>
    </Card>
  );
}
