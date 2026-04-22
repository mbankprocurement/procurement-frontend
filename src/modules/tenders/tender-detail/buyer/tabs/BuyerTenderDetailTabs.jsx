import { Tabs } from "antd";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "@/app/providers/AppProvider";
import { createBuyerTabs } from "./tabs.factory";

export function BuyerTenderDetailTabs({ tender }) {
  const { currentUser } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const items = createBuyerTabs({
    tender,
    currentUser,
  });

  const activeKey = Number(searchParams.get("tab")) || items[0]?.key;

  const onChange = (key) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", key);
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="min-h-[calc(100vh-128px)] bg-[#f5f5f5]">
      <Tabs
        destroyOnHidden
        items={items}
        activeKey={activeKey}
        onChange={onChange}
        tabBarStyle={{
          paddingInline: 32,
          backgroundColor: "#FFF",
        }}
      />
    </div>
  );
}
