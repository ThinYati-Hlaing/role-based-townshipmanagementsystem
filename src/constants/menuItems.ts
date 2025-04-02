import workItemIcon from "../assets/images/icon/workitem.svg";
import announcementIcon from "../assets/images/icon/announcement.svg";
import suggestionIcon from "../assets/images/icon/suggestion.svg";
import knowledgeIcon from "../assets/images/icon/knowledge.svg";
import userProfile from "../assets/images/icon/userprofile.svg"
import employeeIcon from "../assets/images/icon/employee.svg";
import RulesIcon from "../assets/images/icon/rules.svg";
import { ROUTE_PATHs } from "./route_paths";
import { MenuItem } from "../types/menu";
export const menuItems: MenuItem[] = [
    {
        id: 1,
        icon: workItemIcon,
        label: 'Work Items',
        route: ROUTE_PATHs.WORKITEM,
      },
      {
        id:2,
        icon: announcementIcon,
        label: 'Announcements',
        route: ROUTE_PATHs.ANNOUNCEMENT,
      },
      {
        id:3,
        icon: suggestionIcon,
        label: 'Suggestions',
        route: ROUTE_PATHs.SUGGESTION,
      },
      {
        id:4,
        icon: knowledgeIcon,
        label: 'Knowledge Sharing',
        route: ROUTE_PATHs.KNOWLEDGESHARING,

      },
      {
        id:5,
        icon: employeeIcon,
        label: 'Employee',
        route: ROUTE_PATHs.EMPLOYEE,
      },
      {
        id:6,
        icon: userProfile,
        label: 'Profile',
        route: ROUTE_PATHs.PROFILE,
      },
      {
        id:7,
        icon: RulesIcon,
        label: 'Rules and Regulations',
        route: ROUTE_PATHs.RULESANDREGULATIONS,
      }
    
]
