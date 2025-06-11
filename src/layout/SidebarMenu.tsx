import { dispatchStore } from "@/lib/dispatchStore";
import sidebarSlice from "@/redux/slices/sidebar/sidebarSlice";
import { RootState } from "@/redux/store";
import { useGetUpdateStatusQuery } from "@/services/endpoints/auth.api";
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

  const { data: updateStatus } = useGetUpdateStatusQuery({});

  const MENU_UPDATE_STATUS_MAP: Record<string, keyof typeof updateStatus> = {
    "My Tasks": "has_my_task_update",
    "Team Tasks": "has_team_task_update",
    Announcements: "has_announcement_update",
    "Knowledge Sharing": "has_sharing_update",
    "Cash Collection": "cash_collection ",
    // Add more mappings as needed
  };
  console.log("updateStatus", updateStatus);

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
      onClick={(e) => {
        e.stopPropagation();
        if (window.innerWidth < 1024) {
          dispatchStore(sidebarSlice?.actions.toggleState());
        }
      }}
      className="flex items-center w-full p-0 m-0 border-b border-[#DDDDDD]"
    >
      <NavLink
        to={menuItem.route}
        className={`flex w-full px-4 py-4 gap-2 hover:bg-primary hover:text-secondary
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
        <span className="relative flex-shrink-0">
          <img
            className={`transition-transform whitespace-nowrap duration-[400ms] ease-in-out ${
              isOpen ? "translate-x-0" : "translate-x-[50%]"
            }`}
            src={isActiveRoute ? menuItem.activeIcon : menuItem?.icon}
            alt={menuItem.label}
          />
          {!isOpen &&
            MENU_UPDATE_STATUS_MAP[menuItem.label] &&
            updateStatus?.[MENU_UPDATE_STATUS_MAP[menuItem.label]] === true && (
              <span className="absolute top-0 -right-4 inline-block  w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white"></span>
            )}
        </span>
        <span
          className={`relative flex leading-[0.9rem] items-center whitespace-nowrap transition-all duration-200 ease-in-out m-0 p-0${
            isOpen ? "w-full opacity-100" : "max-w-0 opacity-0"
          }`}
        >
          {menuItem.label}
          {MENU_UPDATE_STATUS_MAP[menuItem.label] &&
            updateStatus?.[MENU_UPDATE_STATUS_MAP[menuItem.label]] === true && (
              <span className="absolute top-1.5 -right-1.5 inline-block h-1.5 w-1.5 rounded-full bg-green-500"></span>
            )}
        </span>
      </NavLink>
    </li>
  );
};

export default SidebarMenu;
