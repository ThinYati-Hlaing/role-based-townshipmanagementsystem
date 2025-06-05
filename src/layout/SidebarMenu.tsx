import { RootState } from "@/redux/store";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";

type MenuItemProps = any;
const SidebarMenu: React.FC<MenuItemProps> = ({ menuItem }) => {
  //   const location = useLocation();
  const isOpen = useSelector((state: RootState) => state.sidebar);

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
    <li
      data-tooltip-id="my-tooltip"
      data-tooltip-content={menuItem.label}
      data-tooltip-place="right-start"
      data-tooltip-position-strategy="fixed"
      // data-tooltip-float="true"
      data-tooltip-delay-show={500}
      className="flex items-center w-full p-0 m-0 border-b border-[#DDDDDD]"
    >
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
          className={` transition-transform whitespace-nowrap duration-[400ms] ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-[50%]"
          }`}
          src={isActiveRoute ? menuItem.activeIcon : menuItem?.icon}
          alt={menuItem.label}
        />
        <span
          className={`flex leading-[0.9rem] whitespace-nowrap transition-all duration-200 ease-in-out ${
            isOpen ? "w-full opacity-100" : "max-w-0 opacity-0"
          }`}
        >
          {menuItem.label}
        </span>
      </NavLink>
    </li>
  );
};

export default SidebarMenu;
