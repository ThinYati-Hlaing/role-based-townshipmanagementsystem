import { ROUTE_PATHs } from "./route_paths";
import { MenuItem } from "../types/menu";
import Icons from "../assets/index";
import ActiveIcon from "../assets/index";
import cashCollection from  "../assets/menubar/cashcollection.svg";

export const menuItems: MenuItem[] = [
    {
      id:1,
      icon: Icons.myTasksIcon,
      activeIcon:ActiveIcon.activeMyTaskIcon,
      label:'My Tasks',
      route:ROUTE_PATHs.MYTASKS
    },
        {
            id: 2,
            icon: Icons.teamTasks,
            activeIcon:ActiveIcon.activeTeamTaskIcon,
            label: 'Team Tasks',
            route: ROUTE_PATHs.TEAMTASKS,
            
          },
    
    {
        id: 3,
        icon: Icons.workItemsIcon,
        activeIcon:ActiveIcon.activeWorkItemIcon,
        label: 'Work Items',
        route: ROUTE_PATHs.WORKITEM,
      },
      {
        id: 4,
        icon: cashCollection,
        activeIcon:cashCollection,
        label: 'Cash Collection',
        route: ROUTE_PATHs.CASHERCOLLECTION,
      },
      {
        id:5,
        icon: Icons.announcementIcon,
        activeIcon:ActiveIcon.activeAnnouncementIcon,
        label: 'Announcements',
        route: ROUTE_PATHs.ANNOUNCEMENT,
      },
      {
        id:6,
        icon:   Icons.suggestionIcon,
        activeIcon:ActiveIcon.activeSuggestionIcon,
        label: 'Suggestions',
        route: ROUTE_PATHs.SUGGESTION,
      },
      {
        id: 7,
        icon: Icons.knowledgeIcon,
        activeIcon:ActiveIcon.activeKnowledgeIcon,
        label: 'Knowledge Sharing',
        route: ROUTE_PATHs.KNOWLEDGESHARING,

      },
      {
        id: 8,
        icon: Icons.employeeIcon,
        activeIcon:ActiveIcon.activeEmployeeIcon,
        label: 'Employee',
        route: ROUTE_PATHs.EMPLOYEE,
      },
      {
        id: 9,
        icon: Icons.RulesIcon,
        activeIcon:ActiveIcon.activeRulesIcon,
        label: 'Rules and Regulations',
        route: ROUTE_PATHs.RULESANDREGULATIONS,
      }
    
]
