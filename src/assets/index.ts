// import noPhoto from "./img/nophoto.jpg";
import largeDown from "./img/icons/large-down.svg";
import mediumDown from "./img/icons/medium-down.svg";
import smallDown from "./img/icons/small-down.svg";
import largeUp from "./img/icons/large-up.svg";
import mediumUp from "./img/icons/medium-up.svg";
import smallUp from "./img/icons/small-up.svg";
import search from "./img/icons/search.svg";
import back from "./img/icons/back.svg";
import calendar_icon from "./img/icons/calendar_icon.svg";
import map from "./img/icons/map.svg";
import close from "./img/icons/close.svg";
import yellowSearch from "./img/icons/yellow-search.svg";
import edit from "./img/icons/edit.svg";
import deleteIcon from "./img/icons/delete.svg";
import status from "./img/icons/status.svg";
import addButton from "./img/icons/addbutton.svg";
import BlackClose from "./img/icons/BlackClose.svg";
import deleteCircle from "./img/icons/deleteCircle.svg";
import uploadFile from "./img/icons/uploadFile.svg";
import cross from "./img/icons/cross.svg";
import Simplification from "./img/icons/Simplification.svg";
import customerLocation from "./img/icons/customer-location.svg";
import customerAddressEdit from "./img/icons/customer-address-edit.svg";
import customerAddressDelete from "./img/icons/customer-address-delete.svg";
import Sent from "./img/icons/Sent.svg";
import plus from "./img/icons/plus.svg";
import PDF from "./img/icons/pdf.svg";
import chat from "./img/icons/chat.svg";

// sidebarIcons
import workItemsIcon from "../assets/sidebarIcon/workItemsIcon.svg";
import myTasksIcon from "../assets/sidebarIcon/myTasksIcon.svg";
import teamTasks from "../assets/sidebarIcon/teamTasksIcon.svg";
import announcementIcon from "../assets/sidebarIcon/announcementIcon.svg";
import suggestionIcon from "../assets/sidebarIcon/suggestionIcon.svg";
import knowledgeIcon from "../assets/sidebarIcon/knowledgeSharingIcon.svg";
import employeeIcon from "../assets/sidebarIcon/employeeIcon.svg";
import RulesIcon from "../assets/sidebarIcon/rules&RegulationsIcon.svg";

// activeIcons
import activeWorkItemIcon from "../assets/activeSidebarIcon/workItemsActiveIcon.svg";
import activeMyTaskIcon from "../assets/activeSidebarIcon/myTasksActiveIcon.svg";
import activeTeamTaskIcon from "../assets/activeSidebarIcon/teamTasksActiveIcon.svg";
import activeAnnouncementIcon from "../assets/activeSidebarIcon/announcementActiveIcon.svg";
import activeSuggestionIcon from "../assets/activeSidebarIcon/suggestionActiveIcon.svg";
import activeKnowledgeIcon from "../assets/activeSidebarIcon/knowledgeSharingActiveIcon.svg";
import activeEmployeeIcon from "../assets/activeSidebarIcon/employeeActiveIcon.svg";
import activeRulesIcon from "../assets/activeSidebarIcon/ruleIcon.svg";
import successalert from "../assets/images/icon/success_alert.svg";
import deleteCustomer from "../assets/img/icons/deleteCustomer.svg";

import link from "../assets/img/icons/icons-in-map/link.svg";
import phone from "../assets/img/icons/icons-in-map/phone.svg";
import plant from "../assets/img/icons/icons-in-map/plant.svg";
import location from "../assets/img/icons/icons-in-map/location.svg";
import customMarker from "../assets/img/icons/icons-in-map/customMarker.svg";
import approveLocationMapMarker from "../assets/images/icon/approveLocationMap.svg";
import approveCustomerLocationMapMarker from "../assets/images/icon/approveCustomerLocationMap.svg";
import WithApprovalCustomerLocationMapMarker from "../assets/images/icon/withApprovalLocationMap.svg";
import circleLocationMapMarker from "../assets/images/icon/circle.svg";
import profile from "../assets/img/icons/customer/profile.svg";
import approvelLocationMapMarker from "../assets/images/icon/approvelLocationMapMarker.svg";
import cashcollectionIcon from "../assets/sidebarIcon/cashCollectionIcon.svg";
import activeCashCollectionIcon from "../assets/activeSidebarIcon/cashCollectionActiveIcon.svg";
import car from "../assets/img/car.png";
import file from "../assets/img/icons/file.svg";
import file_error from "../assets/img/icons/file_error.svg";
import forward from "../assets/img/icons/forward.svg";
import discussion from "../assets/img/icons/discussion.svg";
import page from "../assets/img/icons/page.svg";
import page2 from "../assets/img/icons/page2.svg";
import noreport from "../assets/img/noreport.png";
import noplan from "../assets/img/noplan.png";

// import circleLocationMapMarker from "../assets/images/icon/circle.svg"
// import approvelLocationMapMarker from "../assets/images/icon/approvelLocationMapMarker.svg";

interface Icons {
  largeDown: string;
  mediumDown: string;
  smallDown: string;
  largeUp: string;
  mediumUp: string;
  smallUp: string;
  search: string;
  back: string;
  calendar_icon: string;
  map: string;
  close: string;
  BlackClose: string;
  yellowSearch: string;
  edit: string;
  deleteIcon: string;
  status: string;
  addButton: string;
  deleteCircle: string;
  activeWorkItemIcon: string;
  activeMyTaskIcon: string;
  activeTeamTaskIcon: string;
  activeAnnouncementIcon: string;
  activeSuggestionIcon: string;
  activeKnowledgeIcon: string;
  activeEmployeeIcon: string;
  activeRulesIcon: string;
  uploadFile: string;
  workItemsIcon: string;
  myTasksIcon: string;
  teamTasks: string;
  announcementIcon: string;
  suggestionIcon: string;
  knowledgeIcon: string;
  employeeIcon: string;
  RulesIcon: string;
  successalert: string;
  cross: string;
  Simplification: string;
  link: string;
  phone: string;
  plant: string;
  location: string;
  customMarker: string;
  deleteCustomer: string;
  customerLocation: string;
  customerAddressEdit: string;
  customerAddressDelete: string;
  profile: string;
  approveLocationMapMarker: string;
  approveCustomerLocationMapMarker: string;
  WithApprovalCustomerLocationMapMarker: string;
  circleLocationMapMarker: string;
  approvelLocationMapMarker: string;
  car: string;
  file: string;
  file_error: string;
  forward: string;
  discussion: string;
  page: string;
  page2: string;
  noreport: string;
  noplan: string;
  cashcollectionIcon: string;
  activeCashCollectionIcon: string;
  Sent: string;
  plus: string;
  PDF: string;
  chat: string;
}

const icons: Icons = {
  largeDown,
  mediumDown,
  smallDown,
  largeUp,
  mediumUp,
  smallUp,
  search,
  back,
  calendar_icon,
  map,
  close,
  BlackClose,
  yellowSearch,
  edit,
  deleteIcon,
  status,
  addButton,
  deleteCircle,
  activeWorkItemIcon,
  activeMyTaskIcon,
  activeTeamTaskIcon,
  activeAnnouncementIcon,
  activeSuggestionIcon,
  activeKnowledgeIcon,
  activeEmployeeIcon,
  activeRulesIcon,
  uploadFile,
  workItemsIcon,
  myTasksIcon,
  teamTasks,
  announcementIcon,
  suggestionIcon,
  knowledgeIcon,
  employeeIcon,
  RulesIcon,
  successalert,
  cross,
  Simplification,
  link,
  phone,
  plant,
  location,
  customMarker,
  deleteCustomer,
  customerLocation,
  customerAddressEdit,
  customerAddressDelete,
  profile,
  approveLocationMapMarker,
  approveCustomerLocationMapMarker,
  WithApprovalCustomerLocationMapMarker,
  circleLocationMapMarker,
  approvelLocationMapMarker,
  car,
  file,
  file_error,
  forward,
  discussion,
  page,
  page2,
  noreport,
  noplan,
  cashcollectionIcon,
  activeCashCollectionIcon,
  Sent,
  plus,
  PDF,
  chat,
};

export default icons;
