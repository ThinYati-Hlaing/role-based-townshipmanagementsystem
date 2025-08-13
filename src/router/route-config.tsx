import TaskDetail from "@/pages/TaskDetail/TaskDetail.page";
import PageTitle from "../components/PageTitle";
import { ROUTE_PATHs } from "../constants/route_paths";
import {
  AnnouncementPage,
  DashboardPage,
  LoginPage,
  TeamTask,
  TeamTasks,
  Create,
  WorkItemPage,
  MyTask,
  UpdateTask,
  Customers,
  UpdateCustomer,
  VehiclesPage,
  VehiclesDetailPage,
  CreateCustomer,
  CustomerDetail,
  MaintenanceRequestDetailPage,
  RulesandRegulationsPage,
} from "../pages";
import ProtectedRoute from "./ProtectedRoute";
import CheckoutApproval from "@/pages/checkoutApproval/CheckoutApproval";
import CheckApprovalDetail from "@/pages/checkoutApproval/CheckApprovalDetail";
import CheckInOutHistoryPage from "@/pages/checkInOutHistory/CheckInOutHistory.page";
import EmployeeProfile from "@/components/Employee/EmployeeProfile";

import UserProfilePage from "@/pages/UserProfile/UserProfile.page";
import CashCollectionPage from "@/pages/cashCollection/CashCollection.page";
import CashReceiveRecord from "@/components/CashCollections/CashReceive/CashReceiveRecord";
import CashReceiveDetails from "@/components/CashCollections/CashReceive/CashReceiveDetails";
import CashCreateRemittance from "@/components/CashCollections/CashRemit/CashCreateRemittance";
import CashRemittanceDetails from "@/components/CashCollections/CashRemit/CashRemittanceDetails";
import EmployeePage from "@/pages/Employee/Employee.page";
import KnowledgeSharingPage from "@/pages/KnowledgeSharing/KnowledgeSharing.page";
import Suggestion from "@/pages/Suggestion/Suggestion";
import PlansAndReportsPage from "@/pages/PlansAndReports/PlansAndReports.page";
import CasherCollectionPage from "@/pages/cashercollection/CasherCollection.page";
import CasherReceiveDetailPage from "@/pages/cashercollection/CasherReceiveDetail.page";
import CasherRemittanceDetailPage from "@/pages/cashercollection/CasherRemittanceDetail.page";
// import ChatPage from "@/pages/Chat/Chat.page";
import KnowledgeSharingChatPage from "@/pages/KnowledgeSharing/KnowledgeSharingChat.page";
import ChatPage from "@/pages/announcement/AnnouncementChat.page";
import TaskDiscussionPage from "@/pages/TaskDetail/TaskDiscussion.page";

export const routeConfigLists = [
  {
    path: ROUTE_PATHs.DASHBOARD,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Dashboard " />
          <DashboardPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.WORKITEM,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="WORKITEM " />
          <WorkItemPage />
        </ProtectedRoute>
      </>
    ),
  },

  {
    path: ROUTE_PATHs.ANNOUNCEMENT,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Anouncement" />
          <AnnouncementPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CUSTOMERS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Customers" />
          <Customers />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CREATE_CUSTOMERS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="create-customer" />
          <CreateCustomer />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CUSTOMER_DETAIL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="create-customer" />
          <CustomerDetail />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.UPDATE_CUSTOMER,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="update-customer" />
          <UpdateCustomer />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.MY_TASK,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="MyTask" />
          <MyTask />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.TEAM_TASK,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="TeamTasks" />
          <TeamTask />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.TEAM_TASKS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="TeamTask" />
          <TeamTasks />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CREATE,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Create" />
          <Create />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.TASKDETAIL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Task Detail" />
          <TaskDetail />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.UPDATETASK,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Update Task" />
          <UpdateTask />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.VEHICLES,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Vehicles List" />
          <VehiclesPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.VEHICLESDETAIL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="vehicles-detail" />
          <VehiclesDetailPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.MAINTENANCEREQUESTDETAIL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="maintenance-request-detail" />
          <MaintenanceRequestDetailPage />
        </ProtectedRoute>
      </>
    ),
  },

  {
    path: ROUTE_PATHs.CHECKAPPROVAL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Check-in/out Approval" />
          <CheckoutApproval />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CHECKAPPROVALDETAILS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Check-in/out Approval Details" />
          <CheckApprovalDetail />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CHECKINOUT,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Check In/Out" />
          <CheckInOutHistoryPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.EMPLOYEE,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Employee" />
          <EmployeePage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.EMPLOYEEPROFILE,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Employee Profile" />
          <EmployeeProfile />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.KNOWLEDGESHARING,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Knowledge Sharing" />
          <KnowledgeSharingPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.USERPROFILE,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="User Profile" />
          <UserProfilePage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHCOLLECTION,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Cash Collection" />
          <CashCollectionPage />
        </ProtectedRoute>
      </>
    ),
  },

  {
    path: ROUTE_PATHs.CASHRECEIVERECORD,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Cash Received Record" />
          <CashReceiveRecord />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHRECEIVEDETAIL,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Cash Collection Details" />
          <CashReceiveDetails />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHCREATEREMITTANCE,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Cash Remittance" />
          <CashCreateRemittance />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHREMITTANCEDETAILS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Cash Remittance Details" />
          <CashRemittanceDetails />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.PLANSREPORTS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Plans and reports" />
          <PlansAndReportsPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.RULESANDREGULATIONS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Rules and Regulations" />
          <RulesandRegulationsPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.SUGGESTION,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="Suggestion" />
          <Suggestion />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHERCOLLECTION,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="casher collection" />
          <CasherCollectionPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHERRECEIVEDETAILS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="casher receive detail" />
          <CasherReceiveDetailPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CASHERREMITTANCEDETAILS,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="casher remittance detail" />
          <CasherRemittanceDetailPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.CHAT,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="chat page" />
          <ChatPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.TASKCHAT,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="chat page" />
          <TaskDiscussionPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.KNOWLEDGESHARINGCHAT,
    element: (
      <>
        <ProtectedRoute
          allowRoles={[
            "admin",
            "supervisor",
            "area manager",
            "deputy division manager",
          ]}
        >
          <PageTitle title="knowledge sharing chat" />
          <KnowledgeSharingChatPage />
        </ProtectedRoute>
      </>
    ),
  },
  {
    path: ROUTE_PATHs.LOGIN,
    element: (
      <>
        <PageTitle title="Login" />
        <LoginPage />
      </>
    ),
  },
];
