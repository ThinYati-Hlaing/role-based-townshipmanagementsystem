import logoutIcon from "../../assets/images/icon/logout.svg";
import { useLogoutMutation } from "@/services/endpoints/auth.api";
import { useDispatch } from "react-redux";
import { systemLogout } from "@/redux/slices/auth/auth.slice";
import { useEmployeeAccordionIdStore } from "@/store/useEmployeeStore";
import { useTownshipStore } from "@/store/useTownshipStore";
const LogoutModal = ({
  // isLogoutOpen,
  onLogoutClose,
}: {
  isLogoutOpen: boolean;
  onLogoutClose: () => void;
}) => {
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();
  const handleLogout = async () => {
    await logout({}).unwrap();
    dispatch(systemLogout());

    useEmployeeAccordionIdStore.getState().clearActiveAccordionId();
    useEmployeeAccordionIdStore.persist.clearStorage();

    useTownshipStore.getState().setTownshipId(null);
    useTownshipStore.getState().setSelectedRegion(null);
    onLogoutClose(); // Close the modal after logout
  };

  return (
    <div>
      <div className="fixed inset-0 z-40 flex items-center justify-center">
        <div className="z-40 w-[350px] rounded-lg border-l-4 border-[#E94242] bg-white px-5 py-3 shadow-lg">
          <div className="flex items-center space-x-4">
            <img src={logoutIcon} className="h-5 w-5 text-blue-600" />
            <h6 className="font-semibold">Logout</h6>
          </div>
          <p className="text-md mt-2 text-black">
            Are you sure you want to logout?
          </p>
          <div className="mt-4 flex justify-between space-x-4">
            <button
              onClick={onLogoutClose}
              className="w-1/2 cursor-pointer rounded-lg border px-2 py-1 shadow-md"
            >
              Stay Sign In
            </button>
            <button
              onClick={handleLogout}
              className="w-1/2 cursor-pointer rounded-lg bg-[#E94242] px-2 py-1 text-white shadow-md hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
