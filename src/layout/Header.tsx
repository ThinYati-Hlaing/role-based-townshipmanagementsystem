import { useState } from "react";
// import profile from "../assets/images/icon/profile.svg";
import myanmar from "../assets/images/icon/myanmar.svg";
import english from "../assets/images/icon/united state.svg";
import dropdownIcon from "../assets/images/icon/headerdropdown.svg";
import userProfile from "../assets/images/icon/userprofile.svg";
import changePsssword from "../assets/images/icon/changepassword.svg";
import logout from "../assets/images/icon/logout.svg";
import ChangePasswordModal from "../components/modal/ChangePasswordModal";
import LogoutModal from "../components/modal/LogoutModal";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { useNavigate } from "react-router-dom";
import { useLangStore } from "@/hooks/useLangStore";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { dispatchStore } from "@/lib/dispatchStore";
import sidebarSlice from "../redux/slices/sidebar/sidebarSlice";
import SidebarOpenIcon from "../assets/sidebarIcon/menu-arrowopen.svg";
import SidebarCloseIcon from "../assets/sidebarIcon/menu-arrowclose.svg";

export const Header = () => {
  const { lang, changeLang } = useLangStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [languageIcon, setLanguageIcon] = useState(myanmar);
  const [_, setLanguageText] = useState("MM");
  const [modalOpen, setModalOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const isOpen = useSelector((state: RootState) => state.sidebar);
  const navigate = useNavigate();

  const { data: profileData } = useGetProfileQuery({});

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleLanguageIcon = () => {
    // Toggle between two different language icons and text
    if (lang === "my") {
      setLanguageIcon(english); // Second language icon
      setLanguageText("Eng"); // Change text to "Eng"
      changeLang("en");
    } else {
      setLanguageIcon(myanmar); // Default language icon
      setLanguageText("MM");
      // Change text to "MM"
      changeLang("my");
    }
  };

  const handleProfileClick = () => {
    navigate(`/user-profile/${profileData?.id}`);
    setDropdownOpen(false);
  };
  return (
    <>
      {/* <div
              // style={isOpen ? { width: " calc(100% - 250px)" } : { width: " calc(100% - 72px)" }}

        className={`${
          isOpen ? "ml-[300px]" : "ml-[72px]"
        }  w-full overflow-x-hidden transition-[margin]  duration-300 ease-in-out`}
      > */}
      <header
        className="fixed top-0 z-[2]  flex h-[55px] justify-end items-center bg-white pe-3 py-1 transition-[width] duration-300 ease-in-out"
        style={
          isOpen
            ? { width: " calc(100% - 250px)" }
            : { width: " calc(100% - 100px)" }
        }
        // className="relative flex h-[68px] items-center justify-between bg-[#FFFFFF] p-4 text-[#000000] shadow-md"
      >
        {modalOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-between bg-black opacity-60"></div>
        )}
        {logoutModalOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black opacity-60"></div>
        )}
        {/* <div className="flex items-center">
            <img src={logo} alt="Logo" className="mr-2 h-12 w-12" />
            <h6 className="size-[18px} font-[400]">{t("title")}</h6>
          </div> */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            dispatchStore(sidebarSlice?.actions.toggleState());
          }}
          className={` -ml-3 flex h-[55px] items-center  `}
          style={
            isOpen
              ? { width: " calc(100% - 250px)" }
              : { width: " calc(100% - 100px)" }
          }
        >
          <img
            className={`h-[23px]  min-h-[23px] cursor-pointer bg-white/40 ${
              isOpen ? "" : ""
            }`}
            src={isOpen ? SidebarOpenIcon : SidebarCloseIcon}
            alt=""
            onClick={(e) => {
              e.stopPropagation();
              dispatchStore(sidebarSlice?.actions.toggleState());
            }}
          />
        </div>
        <div className="flex justify-end items-end">
          <div className=" flex items-center">
            <div className="flex items-center justify-end mr-4 w-[350px] space-x-2">
              <div
                className=" flex cursor-pointer items-center rounded-md border-2 border-[#54C38A] px-4 py-1.5 shadow-sm"
                onClick={toggleLanguageIcon}
              >
                <img
                  src={languageIcon}
                  alt="Language Change"
                  className="h-6 w-6"
                />
                <span className="ml-2 text-sm font-semibold select-none">
                  {lang === "my" ? "MM" : "Eng"}
                </span>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full">
                <img
                  className="h-10 w-10"
                  src={profileData?.image}
                  alt="profile"
                />
              </div>
              <div className="mr-4 ml-2 text-left">
                <p className="font-semibold">{profileData?.name}</p>
                <p className="text-sm">{profileData?.user_role?.name}</p>
              </div>
              <div className="cursor-pointer" onClick={toggleDropdown}>
                <img
                  src={dropdownIcon}
                  alt="Dropdown Icon"
                  className={dropdownOpen ? "rotate-180" : ""}
                />
              </div>
            </div>
          </div>
          {dropdownOpen && (
            <div className="absolute top-17 right-2 w-48 rounded-md border border-gray-200 bg-white shadow-lg">
              <ul className="py-1.5">
                <li className="border-b-1 border-b-[#DDDDDD] py-1">
                  <div
                    onClick={handleProfileClick}
                    className="w-full cursor-pointer px-3 py-1 text-left"
                  >
                    <img
                      src={userProfile}
                      alt="Change Password"
                      className="inline-block h-6 w-6"
                    />
                    <span className="ml-2">Profile</span>
                  </div>
                </li>
                <li className="border-b-1 border-b-[#DDDDDD] py-1">
                  <div
                    className="flex w-full cursor-pointer px-3 py-1 text-left"
                    onClick={() => {
                      setModalOpen(true);
                      setDropdownOpen(false);
                    }}
                  >
                    <img
                      src={changePsssword}
                      alt="Change Password"
                      className="inline-block h-5 w-5"
                    />
                    <span className="ml-2">Change Password</span>
                  </div>
                </li>
                <li className="py-1">
                  <div
                    className="w-full cursor-pointer px-3 py-1 text-left"
                    onClick={() => {
                      setLogoutModalOpen(true);
                      setDropdownOpen(false);
                    }}
                  >
                    <img
                      src={logout}
                      alt="Logout"
                      className="inline-block h-4 w-4"
                    />
                    <span className="ml-2">Logout</span>
                  </div>
                </li>
              </ul>
            </div>
          )}
        </div>

        {modalOpen && (
          <ChangePasswordModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
          />
        )}
        {logoutModalOpen && (
          <LogoutModal
            isLogoutOpen={logoutModalOpen}
            onLogoutClose={() => setLogoutModalOpen(false)}
          />
        )}
      </header>
      {/* </div> */}
    </>
  );
};

export default Header;
