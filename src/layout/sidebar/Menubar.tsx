import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import { menubar } from "../../constants/menubar";
import { NavLink, useLocation } from "react-router-dom";
import useTranslation from "@/hooks/useTranslation";

const Menubar = ({ updateStatus }: { updateStatus: TownshipDetailType }) => {
  const { data: userProfile } = useGetProfileQuery({});
  const { t } = useTranslation();

  console.log(updateStatus, "updateStatussss");

  const MENUBAR_UPDATE_STATUS_MAP: Record<
    string,
    keyof typeof updateStatus.update
  > = {
    "My Tasks": "my_task",
    "Team Tasks": "team_task",
    "Cash Collection": "cash_collection",
    Vehicles: "maintenance_approval",
    "Check-in/out": "check_in_out_approval",
    // Add more mappings as needed
  };
  // Filter menu items based on menu_access
  const MENUBAR_PERMISSION_MAP: Record<
    string,
    keyof typeof userProfile.menu_access
  > = {
    "My Tasks": "show_my_tasks_menu",
    "Team Tasks": "show_team_tasks_menu",
    "Plans & Reports": "show_plans_reports_menu",
    Customers: "show_customers_menu",
    "Cash Collection": "show_cash_collection_employee_menu",
    Vehicles: "show_vehicles_menu",
    "Check-in/out": "show_check_in_out_menu",
    "Check-in/out Approval": "show_check_in_out_approval_menu",
  };

  const filteredMenuBarItems = menubar.filter((menu) => {
    // Get the corresponding permission key from the map
    const permissionKey = MENUBAR_PERMISSION_MAP[menu.label];

    return permissionKey && userProfile?.menu_access?.[permissionKey] === true;
  });

  const location = useLocation();

  return (
    <div>
      <div className="scrollbar-thin overflow-x-auto xl:overflow-x-hidden">
        <div className="flex w-[100px] items-center space-x-4 rounded-lg p-2 sm:w-[300px] md:w-[500px] lg:w-[600px] xl:w-[800px] 2xl:w-[1280px]">
          {filteredMenuBarItems.map((item, index) => (
            <div className="flex-shrink-0" key={index}>
              <NavLink
                to={item.route}
                className={({ isActive }) => {
                  const isDefaultActive =
                    item.label === "Team Tasks" &&
                    (location.pathname === "/work-item" ||
                      location.pathname === "");
                  return `flex items-center gap-2 rounded-lg bg-[#E6F6EE] px-4 py-2 text-[16px] font-[500] text-green-700 transition duration-200 hover:bg-[#8AD6AF] ${
                    isActive || isDefaultActive
                      ? "bg-green-300 text-white"
                      : "bg-green-50"
                  }`;
                }}
              >
                <div className="relative flex items-center gap-2 whitespace-nowrap">
                  <img src={item.icon} alt={item.label} className="h-5 w-5" />
                  <div>
                    {t(item.label)}
                    {MENUBAR_UPDATE_STATUS_MAP[item.label] &&
                      updateStatus?.update[
                        MENUBAR_UPDATE_STATUS_MAP[item.label]
                      ] === true && (
                        <span className="absolute top-1 -right-1.5 inline-block h-1.5 w-1.5 rounded-full bg-green-500"></span>
                      )}
                  </div>
                </div>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menubar;
