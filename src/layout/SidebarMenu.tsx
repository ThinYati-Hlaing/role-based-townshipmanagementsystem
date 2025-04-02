import React from "react";
import { NavLink, useLocation } from "react-router-dom";

type MenuItemProps = any;
const SidebarMenu: React.FC<MenuItemProps> = ({ menuItem }) => {
  //   const location = useLocation();
  return (
    <li className="flex items-center w-full">
      <NavLink
        to={menuItem.route}
        className="flex items-center w-full px-4 py-4 gap-2 border-b border-[#DDDDDD]"
      >
        <img src={menuItem.icon} alt="" />
        <span>{menuItem.label}</span>
      </NavLink>
    </li>
  );
};

export default SidebarMenu;
