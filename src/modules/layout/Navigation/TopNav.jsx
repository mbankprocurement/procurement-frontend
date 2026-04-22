import { Menu } from "antd";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { buildMenu } from "@/modules/layout/Navigation/menuConfig";

export function TopNav({ currentUser }) {
  const navigate = useNavigate();

  const menuItems = useMemo(() => buildMenu(currentUser), [currentUser]);

  const handleMenu = useCallback(
    ({ key }) => {
      navigate(key);
    },
    [navigate],
  );

  return <Menu mode="horizontal" onClick={handleMenu} items={menuItems} />;
}
