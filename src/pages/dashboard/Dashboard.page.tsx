import { useDispatch } from "react-redux";
import { systemLogout } from "../../redux/slices/auth/auth.slice";
import useAccessMenu from "../../hooks/useAccessMenu";
import { useLogoutMutation } from "../../services/endpoints/auth.api";
import localIcon from "../../assets/index";

export default function DashboardPage() {
  const [logout, { isLoading }] = useLogoutMutation();
  const { menus } = useAccessMenu();
  const dispatch = useDispatch();
  const handleLogout = async () => {
    await logout({}).unwrap();
    dispatch(systemLogout());
  };
  return (
    <div className="w-full space-y-3 p-5">
      <h6 className="text-[color:var(--color-pink)]">Dashboard page</h6>
      <button
        className="cursor-pointer rounded-md bg-blue-700 p-3 text-white"
        onClick={handleLogout}
      >
        Logout
        {isLoading && "..."}
      </button>
      <div className="space-y-2">
        <h6>Access Menus</h6>
        <ul className="space-y-2">
          {menus.map((menu) => (
            <li
              key={menu.id}
              className="sub-title-3 w-fit rounded-md border p-2"
            >
              {menu.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
