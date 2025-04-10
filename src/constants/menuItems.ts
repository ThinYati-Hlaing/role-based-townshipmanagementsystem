import myTaskIcon from "../assets/images/icon/my_task.svg";
import workItemIcon from "../assets/images/icon/workitem.svg";
import announcementIcon from "../assets/images/icon/announcement.svg";
import suggestionIcon from "../assets/images/icon/suggestion.svg";
import knowledgeIcon from "../assets/images/icon/knowledge.svg";
import employeeIcon from "../assets/images/icon/employee.svg";
import RulesIcon from "../assets/images/icon/rules.svg";
import teamTasks from "../assets/images/icon/teamTask.svg";

import { ROUTE_PATHs } from "./route_paths";
import { MenuItem } from "../types/menu";
import LocalIcon from "../assets/index";
export const menuItems: MenuItem[] = [
    {
      id:1,
      icon: myTaskIcon,
      activeIcon:LocalIcon.activeMyTaskIcon,
      label:'My Tasks',
      route:ROUTE_PATHs.MYTASKS
    },
        {
            id: 2,
            icon: teamTasks,
            activeIcon:LocalIcon.activeTeamTaskIcon,
            label: 'Team Tasks',
            route: ROUTE_PATHs.TEAMTASKS,
            
          },
    
    {
        id: 3,
        icon: workItemIcon,
        activeIcon:LocalIcon.activeWorkItemIcon,
        label: 'Work Items',
        route: ROUTE_PATHs.WORKITEM,
      },
      {
        id:4,
        icon: announcementIcon,
        activeIcon:LocalIcon.activeAnnouncementIcon,
        label: 'Announcements',
        route: ROUTE_PATHs.ANNOUNCEMENT,
      },
      {
        id:5,
        icon: suggestionIcon,
        activeIcon:LocalIcon.activeSuggestionIcon,
        label: 'Suggestions',
        route: ROUTE_PATHs.SUGGESTION,
      },
      {
        id:6,
        icon: knowledgeIcon,
        activeIcon:LocalIcon.activeKnowledgeIcon,
        label: 'Knowledge Sharing',
        route: ROUTE_PATHs.KNOWLEDGESHARING,

      },
      {
        id: 7,
        icon: employeeIcon,
        activeIcon:LocalIcon.activeEmployeeIcon,
        label: 'Employee',
        route: ROUTE_PATHs.EMPLOYEE,
      },
      {
        id: 8,
        icon: RulesIcon,
        label: 'Rules and Regulations',
        route: ROUTE_PATHs.RULESANDREGULATIONS,
      }
    
]
