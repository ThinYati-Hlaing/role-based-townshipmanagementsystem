import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import { menubar } from "../../constants/menubar";
import { NavLink } from "react-router-dom";

const Menubar = () => {
  const { data: userProfile } = useGetProfileQuery({});
  const ALWAYS_VISIBLE = ["Cash Collection"];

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

  const ALWAYS_VISIBLE = ["Cash Collection"];

  const filteredMenuBarItems = menubar.filter((menu) => {
    if (ALWAYS_VISIBLE.includes(menu.label)) return true;

    // Get the corresponding permission key from the map
    const permissionKey = MENUBAR_PERMISSION_MAP[menu.label];

    return permissionKey && userProfile?.menu_access?.[permissionKey] === true;
  });

  return (
    <div
      className="max-w-[400px] overflow-x-auto lg:max-w-full"
      style={{ scrollbarWidth: "thin" }}
    >
      <div className="flex max-w-full items-center space-x-4 rounded-lg p-2">
        {filteredMenuBarItems.map((item, index) => (
          <div className="flex-shrink-0" key={index}>
            <NavLink
              to={item.route}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg bg-[#E6F6EE] px-4 py-2 text-[16px] font-[500] text-green-700 transition duration-200 hover:bg-[#8AD6AF] ${
                  isActive ? "bg-green-300 text-white" : "bg-green-50"
                }`
              }
            >
              <div className="flex items-center gap-2 whitespace-nowrap">
                <img src={item.icon} alt={item.label} className="h-5 w-5" />
                <div>{item.label}</div>
              </div>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menubar;
