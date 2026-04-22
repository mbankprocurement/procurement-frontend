import { ConfigProvider, App as AntApp } from "antd";
import locale from "antd/locale/mn_MN";

export default function AntdProvider({ children }) {
  return (
    <ConfigProvider
      locale={locale}
      theme={{
        token: {
          fontFamily: "Inter, sans-serif",
          colorPrimary: "#015eea",
        },
        components: {
          Menu: {
            colorText: "#616161",
            fontSize: "14px",
            iconMarginInlineEnd: 4,
            itemHoverColor: "#015EEA",
          },
          Form: {
            labelColor: "#111111E5",
            labelRequiredMarkColor: "#F5222D",
            itemMarginBottom: 16,
          },
          Tabs: { itemColor: "#616161" },
          Progress: { fontSize: 1 },
          Radio: {
            wrapperMarginInlineEnd: 0,
            paddingInlineStart: 0,
          },
          Typography: {
            titleMarginBottom: 0,
            titleMarginTop: 0,
          },
        },
      }}
    >
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  );
}
