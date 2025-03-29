/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import { useGetProfileQuery } from "../services/endpoints/auth.api";

type Menu = {
  id: number;
  name: string;
};

export default function useAccessMenu() {
  const { data } = useGetProfileQuery({});
  const [menus, setMenus] = useState<Menu[]>([]);

  useEffect(() => {
    if (data?.menu_access) {
      const menuArray = Object.entries(data.menu_access)
        .filter(([key, value]) => value === true) // Keep only true values
        .map(([key], index) => {
          const name = key.replace("show_", "").replace("_menu", "");
          return { id: index + 1, name };
        });
      setMenus(menuArray);
    }
  }, [data]);

  return { menus };
}
