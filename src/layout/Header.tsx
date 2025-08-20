import { useEffect, useState } from "react";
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
import useTranslation from "@/hooks/useTranslation";

export const Header = () => {
  const { lang, changeLang } = useLangStore();
  const { t } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [languageIcon, setLanguageIcon] = useState(
    lang === "my" ? myanmar : english
  );
  const [_, setLanguageText] = useState(lang === "my" ? "MM" : "Eng");
  const [modalOpen, setModalOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const isOpen = useSelector((state: RootState) => state.sidebar);
  const navigate = useNavigate();

  const [headerWidth, setHeaderWidth] = useState("100%");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 425) {
        setHeaderWidth(isOpen ? "calc(100% - 250px)" : "calc(100% - 0px)");
      } else {
        setHeaderWidth(isOpen ? "calc(100% - 250px)" : "calc(100% - 100px)");
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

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
      <header
        className="fixed top-0 z-[2] flex h-[55px] items-center bg-white py-1 transition-[width] duration-300 ease-in-out md:justify-end lg:justify-end"
        style={{ width: headerWidth }}
      >
        {modalOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-between bg-black opacity-60"></div>
        )}
        {logoutModalOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black opacity-60"></div>
        )}
        <div
          onClick={(e) => {
            e.stopPropagation();
            dispatchStore(sidebarSlice?.actions.toggleState());
          }}
          className={`-ml-3 flex h-[55px] items-center`}
          style={
            isOpen
              ? { width: " calc(100% - 250px)" }
              : { width: " calc(100% - 100px)" }
          }
        >
          <img
            className={`h-[23px] min-h-[23px] min-w-[23px] cursor-pointer bg-white/40 ${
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
        <div
          className={`${isOpen ? "hidden" : "flex"} items-end justify-end md:flex lg:flex`}
        >
          <div className="flex items-center">
            <div className="xs:mr-[30px] mr-3 flex w-[350px] justify-end items-center space-x-2 md:mr-4  lg:mr-4 user-select-none">
              <div
                className="flex w-[100px] justify-center cursor-pointer user-select-none items-center rounded-md border-2 border-[#54C38A] px-4 py-1.5 shadow-sm"
                onClick={toggleLanguageIcon}
              >
                <img
                  src={languageIcon}
                  alt="Language Change"
                  className="h-6 w-6 user-select-none"
                />
                <span className="ml-2 text-sm font-semibold select-none">
                  {lang === "my" ? "MM" : "Eng"}
                </span>
              </div>
              <div className="flex items-center">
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
          </div>
          {dropdownOpen && (
            <div className="absolute top-17 w-48 rounded-md border border-gray-200 bg-white shadow-lg md:right-2 lg:right-2">
              <ul className="py-1.5">
                <li className="border-b-1 border-b-[#DDDDDD] py-1">
                  <div
                    onClick={handleProfileClick}
                    className="w-full cursor-pointer px-3 py-1 text-left"
                  >
                    <img
                      src={userProfile}
                      alt="profile"
                      className="inline-block h-6 w-6"
                    />
                    <span className="ml-2">{t("Profile")}</span>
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
                    <span className="ml-2">{t("Change Password")}</span>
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
                    <span className="ml-2">{t("Logout")}</span>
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
