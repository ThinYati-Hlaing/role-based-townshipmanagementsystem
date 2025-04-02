import { MenuItem } from "../types/menu";
import cashCollection from  "../assets/menubar/cashcollection.svg";
import checkApproval from "../assets/menubar/checkapproval.svg";
import checkInOut from "../assets/menubar/checkinout.svg";
import customers from "../assets/menubar/customers.svg";
import myTasks from "../assets/menubar/mytasks.svg";
import plansReports from "../assets/menubar/plans.svg";
import teamTasks from "../assets/menubar/teamtasks.svg";
import vehicles from "../assets/menubar/vehicles.svg";
import { ROUTE_PATHs } from "./route_paths";

export const menubar: MenuItem[]= [
    {
        id: 1,
        icon: teamTasks,
        label: 'Team Tasks',
        route: ROUTE_PATHs.TEAMTASKS,
      },
      {
        id:2,
        icon: customers,
        label: 'Customers',
        route: ROUTE_PATHs.CUSTOMERS,
      },
      {
        id:3,
        icon: cashCollection,
        label: 'Cash Collection',
        route: ROUTE_PATHs.CASHCOLLECTION,
      },
      {
        id:4,
        icon: vehicles,
        label: 'Vehicles',
        route: ROUTE_PATHs.VEHICLES,

      },
      {
        id:5,
        icon: checkApproval,
        label: 'Check-in/out Approval',
        route: ROUTE_PATHs.CHECKAPPROVAL,
      },
      {
        id:6,
        icon: checkInOut,
        label: 'Check-in/out',
        route: ROUTE_PATHs.CHECKAPPROVAL,
      },
      {
        id:7,
        icon: myTasks,
        label: 'My Tasks',
        route: ROUTE_PATHs.MYTASKS,
      },
      {
        id:8,
        icon: plansReports,
        label: 'Plans & Reports',
        route: ROUTE_PATHs.PLANSREPORTS,
      },
]

  
