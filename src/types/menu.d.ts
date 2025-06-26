import { menubar } from "../constants/menubar";
type MenuItem = {
  id: number;
  key?: string;
  icon: string;
  activeIcon?: string;
  label: string;
  route: string;
};
