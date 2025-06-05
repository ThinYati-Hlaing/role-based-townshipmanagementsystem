export const ROUTE_PATHs = {
  // UI
  DASHBOARD: "/dashboard",
  WORKITEM: "/work-item",
  ANNOUNCEMENT: "/announcement",
  MY_TASK: "/mytasks",
  TEAM_TASK: "/team-task",
  CREATE: "/create",
  UPDATETASK: "/update-task/:taskId",
  SUGGESTION: "/suggestion",
  KNOWLEDGESHARING: "/knowledge-sharing",
  EMPLOYEE: "/employee",
  EMPLOYEEPROFILE: "/employee-profile/:employeeId/",
  USERPROFILE: "/user-profile/:userId",
  PROFILE: "/profile",
  RULESANDREGULATIONS: "/rules-and-regulations",
  TASKDETAIL: "/task-detail/:taskId",

  // AUTH
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  // MenuBar
  MYTASKS: "/mytasks",
  TEAMTASKS: "/team-task",
  VEHICLES: "/vehicles",
  VEHICLESDETAIL: "/vehicle/:vehicleId",
  MAINTENANCEREQUESTDETAIL: "/maintenance-request-detail/:requestId",
  CUSTOMERS: "/customers",
  CUSTOMER_DETAIL: "/customers/:id",
  CREATE_CUSTOMERS: "/create-customer",
  UPDATE_CUSTOMER: "/update-customer/:id",
  CASHCOLLECTION: "/cashcollection",
  CASHRECEIVERECORD: "/work-item/cashreceive",
  CASHRECEIVEDETAIL: "/work-item/cashreceivedetails/:cashreceiveId",
  CASHCREATEREMITTANCE: "/work-item/cashremittance",
  CASHREMITTANCEDETAILS: "/work-item/cashremittancedetails/:cashremittanceId",
  CASHERCOLLECTION: "/cashercollection",
  CASHERRECEIVEDETAILS:
    "/cashercollection/casherreceivedetails/:casherreceiveId",
  CASHERREMITTANCEDETAILS:
    "/cashercollection/casherremittancedetails/:casherremittanceId",
  CHECKINOUT: "/checkinout",
  CHECKAPPROVAL: "/work-item/checkapproval",
  CHECKAPPROVALDETAILS: "/work-item/checkapprovaldetails/:checkapprovalId",
  PLANSREPORTS: "/plansreports",
  CHAT: "/discussion/:id",
};
