import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

type MenuItemProps = any;
const SidebarMenu: React.FC<MenuItemProps> = ({ menuItem }) => {
  //   const location = useLocation();

  const [isActiveRoute, setIsActiveRoute] = useState(false);
  const location = useLocation();
  const { pathname } = location;

  useEffect(() => {
    const isMenuActive =
      (pathname === "/work-item" && menuItem.route === "/work-item") ||
      pathname === menuItem.route ||
      pathname.includes(menuItem.route) ||
      (menuItem.route !== "/work-item" && pathname.includes(menuItem.route));
    setIsActiveRoute(isMenuActive);
  }, [pathname, menuItem.route]);

  return (
    <li className="flex items-center w-full p-0 m-0 border-b border-[#DDDDDD]">
      <NavLink
        to={menuItem.route}
        className={`flex items-center w-full px-4 py-4 gap-2 hover:bg-primary hover:text-secondary
          ${isActiveRoute && " bg-primary text-secondary"} `}
        onMouseEnter={(e) => {
          const img = e.currentTarget.querySelector("img");
          if (img && !isActiveRoute) img.src = menuItem.activeIcon;
        }}
        onMouseLeave={(e) => {
          const img = e.currentTarget.querySelector("img");
          if (img && !isActiveRoute) img.src = menuItem.icon;
        }}
      >
        <img
          src={isActiveRoute ? menuItem.activeIcon : menuItem?.icon}
          alt={menuItem.label}
        />
        <span>{menuItem.label}</span>
      </NavLink>
    </li>
  );
};

export default SidebarMenu;
