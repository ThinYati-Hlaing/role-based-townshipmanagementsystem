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
      (menuItem.route !== "/work-item" && pathname.includes(menuItem.route));
    const isactive = isMenuActive;
    setIsActiveRoute(isactive);
  }, []);

  return (
    <li className="flex items-center w-full">
      <NavLink
        to={menuItem.route}
        className={`flex items-center w-full px-4 py-4 gap-2 border-b border-[#DDDDDD]
          ${isActiveRoute && " bg-primary text-secondary"} hover:bg-primary hover:text-secondary`}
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
          alt=""
        />
        <span >{menuItem.label}</span>
      </NavLink>
    </li>
  );
};

export default SidebarMenu;
