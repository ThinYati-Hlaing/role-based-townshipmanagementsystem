import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import { menubar } from "../../constants/menubar";
import { NavLink } from "react-router-dom";

const Menubar = () => {
  const { data: userProfile, isLoading } = useGetProfileQuery({});

  // Filter menu items based on menu_access
  const MENUBAR_PERMISSION_MAP: Record<
    string,
    keyof typeof userProfile.menu_access
  > = {
    "My Tasks": "show_my_tasks_menu",
    "Team Tasks": "show_team_tasks_menu",
    "Plans & Reports": "show_plans_reports_menu",
    Customers: "show_customers_menu",
    Vehicles: "show_vehicles_menu",
    "Check-in/out": "show_check_in_out_menu",
    "Check-in/out Approval": "show_check_in_out_approval_menu",
  };

  const filteredMenuBarItems = menubar.filter((menu) => {
    // Get the corresponding permission key from the map
    const permissionKey = MENUBAR_PERMISSION_MAP[menu.label];

    return permissionKey && userProfile?.menu_access?.[permissionKey] === true;
  });

  return (
    <div className="flex space-x-2 p-2 rounded-lg">
      {filteredMenuBarItems.map((item, index) => (
        <NavLink
          key={index}
          to={item.route}
          className={({ isActive }) =>
            `flex items-center gap-2 px-2 py-2 rounded-lg bg-[#E6F6EE] text-green-700 text-[16px] font-[500]
   hover:bg-[#8AD6AF] transition duration-200 ${
     isActive ? "bg-green-300 text-white" : "bg-green-50"
   }`
          }
        >
          <img src={item.icon} alt={item.label} className="" />
          {item.label}
        </NavLink>
      ))}
    </div>
  );
};

export default Menubar;
