import { useMenuItems } from "../../constants/menuItems";
import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import SidebarMenu from "../SidebarMenu";
import { Skeleton } from "@/components/ui/skeleton";
import useTranslation from "@/hooks/useTranslation";
import { RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import logo from "../../assets/logo/logo.svg";
import { Tooltip } from "react-tooltip";
import { useEffect } from "react";
import { setState } from "@/redux/slices/sidebar/sidebarSlice";
export const Sidebar = () => {
  const menuItems = useMenuItems();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { data: userProfile, isLoading } = useGetProfileQuery({});
  const isOpen = useSelector((state: RootState) => state.sidebar);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1025) {
        dispatch(setState(false));
      } else {
        dispatch(setState(true));
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  if (isLoading) {
    return (
      <aside className="bg-card w-64 border-r">
        <div className="h-full p-4">
          <div className="space-y-4">
            {menuItems.map((_, index) => (
              <div key={index} className="flex items-center space-x-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-7 w-32" />
              </div>
            ))}
          </div>
        </div>
      </aside>
    );
  }
  // const ALWAYS_VISIBLE = ["Work Items", "Rules and Regulations"];

  // // Filter menu items based on menu_access

  // const MENU_PERMISSION_MAP: Record<
  //   string,
  //   keyof typeof userProfile.menu_access
  // > = {
  //   "My Tasks": "show_my_tasks_menu",
  //   "Team Tasks": "show_team_tasks_menu",
  //   "Cash Collection": "show_cash_collection_cashier_menu",
  //   Announcements: "show_announcement_menu",
  //   Suggestions: "show_suggestion_menu",
  //   "Knowledge Sharing": "show_knowledge_sharing_menu",
  //   Employee: "show_employee_menu",
  // };

  const ALWAYS_VISIBLE = ["WORKITEM", "RULESANDREGULATIONS"];

  const MENU_PERMISSION_MAP: Record<
    string,
    keyof typeof userProfile.menu_access
  > = {
    MYTASKS: "show_my_tasks_menu",
    TEAMTASKS: "show_team_tasks_menu",
    CASHERCOLLECTION: "show_cash_collection_cashier_menu",
    ANNOUNCEMENT: "show_announcement_menu",
    SUGGESTION: "show_suggestion_menu",
    KNOWLEDGESHARING: "show_knowledge_sharing_menu",
    EMPLOYEE: "show_employee_menu",
  };
  // const filteredMenuItems = menuItems.filter((item: any) => {
  //   if (ALWAYS_VISIBLE.includes(item.label)) return true;

  //   // Get the corresponding permission key from the map
  //   const permissionKey = MENU_PERMISSION_MAP[item.label];

  //   return permissionKey && userProfile?.menu_access?.[permissionKey] === true;
  // });
  const filteredMenuItems = menuItems.filter((item: any) => {
    if (ALWAYS_VISIBLE.includes(item.key)) return true;

    const permissionKey = MENU_PERMISSION_MAP[item.key];
    return permissionKey && userProfile?.menu_access?.[permissionKey] === true;
  });
  return (
    <div
      id="aside"
      className={`fixed inset-y-0 left-0 z-[1] flex ${
        isOpen ? "md:w-[250px] lg:w-[250px]" : "w-[90px]"
      }`}
    >
      {!isOpen && <Tooltip id="my-tooltip" className="z-[100]" clickable />}
      <div
        className={`transition-width inset-y-0 left-0 z-[2] transform border-r-2 border-neutral-200 bg-white duration-300 ease-in-out ${
          isOpen ? "w-[250px] lg:w-[250px]" : "w-[90px]"
        }`}
      >
        {/* <div className="absolute  flex h-[55px] w-full items-center justify-between "> */}
        <div className="flex w-full items-center px-5 py-1">
          <img src={logo} alt="Logo" className="mr-2 h-12 w-12" />
          <h6 className="size-[18px} font-[400] whitespace-nowrap">
            {isOpen && t("title")}
          </h6>
        </div>
        {/* </div> */}
        {/* <aside className="min-w-[200px] border-2 border-[#DDDDDD] bg-[#FFFFFF] text-[#000000]"> */}
        <nav
          //  className="p-0"
          className="SideBarScrollDesign custom-scrollbar overflow-x-hidden overflow-y-auto"
          style={{ height: "calc(100% - 55px)" }}
        >
          <ul className="space-y-2 space-x-3.5">
            {filteredMenuItems.map((menuItem) => (
              <SidebarMenu menuItem={menuItem} key={menuItem.id} />
            ))}
          </ul>
        </nav>
        {/* </aside> */}
      </div>
    </div>
  );
};

export default Sidebar;
