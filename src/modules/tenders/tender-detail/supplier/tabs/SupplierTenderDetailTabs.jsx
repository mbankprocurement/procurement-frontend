import { Tabs } from "antd";
import { useSearchParams } from "react-router-dom";
import { createSupplierTabs } from "./tabs.factory";
import { useSupplierTenderPermissions } from "../hooks";

export function SupplierTenderDetailTabs({ tender, tenderResponse }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const permissions = useSupplierTenderPermissions(tenderResponse);

  const items = createSupplierTabs({
    tender,
    permissions,
    tenderResponse,
  });

  const activeKey = Number(searchParams.get("tab")) || items[0]?.key;

  const onChange = (key) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params, { replace: true });
  };

  return (
    <Tabs
      destroyOnHidden
      items={items}
      activeKey={activeKey}
      onChange={onChange}
      tabBarStyle={{
        paddingInline: 50,
        backgroundColor: "#FFF",
      }}
    />
  );
}
