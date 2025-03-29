import { useDispatch } from "react-redux";
import { systemLogout } from "../../redux/slices/auth/auth.slice";
import useAccessMenu from "../../hooks/useAccessMenu";
import { useLogoutMutation } from "../../services/endpoints/auth.api";

export default function DashboardPage() {
  const [logout, { isLoading }] = useLogoutMutation();
  const { menus } = useAccessMenu();
  const dispatch = useDispatch();
  const handleLogout = async () => {
    await logout({}).unwrap();
    dispatch(systemLogout());
  };
  return (
    <div className=" p-5 space-y-3">
      <h6>Dashboard page</h6>
      <button
        className=" cursor-pointer bg-blue-700 text-white p-3 rounded-md"
        onClick={handleLogout}
      >
        Logout
        {isLoading && "..."}
      </button>
      <div className=" space-y-2">
        <h6>Access Menus</h6>
        <ul className=" space-y-2">
          {menus.map((menu) => (
            <li
              key={menu.id}
              className=" border p-2 rounded-md w-fit sub-title-3"
            >
              {menu.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
