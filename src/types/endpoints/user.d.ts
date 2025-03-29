interface Country {
  id: number;
  name: string;
}

interface State {
  id: number;
  name: string;
}

//   interface Township {} // Assuming it's an empty object, you might need to define its structure.

interface UserRole {
  id: number;
  name: string;
}

interface MenuAccess {
  show_announcement_menu: boolean;
  show_suggestion_menu: boolean;
  show_employee_menu: boolean;
  show_knowledge_sharing_menu: boolean;
  show_my_tasks_menu: boolean;
  show_team_tasks_menu: boolean;
  show_plans_reports_menu: boolean;
  show_customers_menu: boolean;
  show_vehicles_menu: boolean;
  show_vehicles_maintenance_menu: boolean;
  show_check_in_out_menu: boolean;
  show_check_in_out_approval_menu: boolean;
}

interface FunctionalAccess {
  announcement_create_permission: boolean;
  announcement_approve_permission: boolean;
  check_in_out_approval_permission: boolean;
}

interface UserData {
  id: number;
  name: string;
  street: string;
  street2: string;
  country: Country;
  state: State;
  // township: Township;
  city: string;
  zip: string;
  phone: string;
  mobile: string;
  email: string;
  image: string;
  user_role: UserRole;
  menu_access: MenuAccess;
  functional_access: FunctionalAccess;
}
