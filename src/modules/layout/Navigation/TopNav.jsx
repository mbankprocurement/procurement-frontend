import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { buildMenu } from "@/modules/layout/Navigation/menuConfig";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export function TopNav({ currentUser }) {
  const navigate = useNavigate();

  const menuItems = useMemo(() => buildMenu(currentUser), [currentUser]);

  const handleNavigate = useCallback(
    (key) => {
      navigate(key);
    },
    [navigate],
  );

  const renderMenuItem = (item) => {
    const hasChildren = item.children && item.children.length > 0;

    if (hasChildren) {
      return (
        <NavigationMenuItem key={item.key}>
          <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-56">
              {item.children.map((child) => (
                <li key={child.key} className={child.className || ""}>
                  <NavigationMenuLink
                    asChild
                    onClick={() => handleNavigate(child.key)}
                    className="cursor-pointer"
                  >
                    <div>{child.label}</div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      );
    }

    return (
      <NavigationMenuItem key={item.key}>
        <NavigationMenuLink
          asChild
          className={navigationMenuTriggerStyle() + " cursor-pointer"}
          onClick={() => handleNavigate(item.key)}
        >
          <div>{item.label}</div>
        </NavigationMenuLink>
      </NavigationMenuItem>
    );
  };

  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>{menuItems.map(renderMenuItem)}</NavigationMenuList>
    </NavigationMenu>
  );
}
