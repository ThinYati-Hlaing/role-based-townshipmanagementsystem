import { ROUTE_PATHs } from "./route_paths";
import { MenuItem } from "../types/menu";
import Icons from "../assets/index";
import ActiveIcon from "../assets/index";
import useTranslation from "@/hooks/useTranslation";

export const useMenuItems = (): MenuItem[] => {
  const { t } = useTranslation();
  return [
    {
      id: 1,
      key: "MYTASKS",
      icon: Icons.myTasksIcon,
      activeIcon: ActiveIcon.activeMyTaskIcon,
      label: t("myTasks"),
      route: ROUTE_PATHs.MYTASKS,
    },
    {
      id: 2,
      key: "TEAMTASKS",
      icon: Icons.teamTasks,
      activeIcon: ActiveIcon.activeTeamTaskIcon,
      label: t("Team Tasks"),
      // route: ROUTE_PATHs.TEAMTASKS,
      route: "/team-tasks",
    },

    {
      id: 3,
      key: "WORKITEM",
      icon: Icons.workItemsIcon,
      activeIcon: ActiveIcon.activeWorkItemIcon,
      label: t("Work Items"),
      route: ROUTE_PATHs.WORKITEM,
    },
    {
      id: 4,
      key: "CASHERCOLLECTION",
      icon: Icons.cashcollectionIcon,
      activeIcon: ActiveIcon.activeCashCollectionIcon,
      label: t("Cash Collection"),
      route: ROUTE_PATHs.CASHERCOLLECTION,
    },
    {
      id: 5,
      key: "ANNOUNCEMENT",
      icon: Icons.announcementIcon,
      activeIcon: ActiveIcon.activeAnnouncementIcon,
      label: t("announcements"),
      route: ROUTE_PATHs.ANNOUNCEMENT,
    },
    {
      id: 6,
      key: "SUGGESTION",
      icon: Icons.suggestionIcon,
      activeIcon: ActiveIcon.activeSuggestionIcon,
      label: t("Suggestions"),
      route: ROUTE_PATHs.SUGGESTION,
    },
    {
      id: 7,
      key: "KNOWLEDGESHARING",
      icon: Icons.knowledgeIcon,
      activeIcon: ActiveIcon.activeKnowledgeIcon,
      label: t("Knowledge Sharing"),
      route: ROUTE_PATHs.KNOWLEDGESHARING,
    },
    {
      id: 8,
      key: "EMPLOYEE",
      icon: Icons.employeeIcon,
      activeIcon: ActiveIcon.activeEmployeeIcon,
      label: t("employee"),
      route: ROUTE_PATHs.EMPLOYEE,
    },
    {
      id: 9,
      key: "RULESANDREGULATIONS",
      icon: Icons.RulesIcon,
      activeIcon: ActiveIcon.activeRulesIcon,
      label: t("Rules and Regulations"),
      route: ROUTE_PATHs.RULESANDREGULATIONS,
    },
  ];
};
