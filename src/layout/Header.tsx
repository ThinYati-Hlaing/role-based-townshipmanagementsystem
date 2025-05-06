import { useState } from "react";
import logo from "../assets/logo/logo.svg";
import profile from "../assets/images/icon/profile.svg";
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
export const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [languageIcon, setLanguageIcon] = useState(myanmar);
  const [languageText, setLanguageText] = useState("MM");
  const [modalOpen, setModalOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const navigate = useNavigate();

  const { data: profileData } = useGetProfileQuery({});

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleLanguageIcon = () => {
    // Toggle between two different language icons and text
    if (languageIcon === myanmar) {
      setLanguageIcon(english); // Second language icon
      setLanguageText("Eng"); // Change text to "Eng"
    } else {
      setLanguageIcon(myanmar); // Default language icon
      setLanguageText("MM"); // Change text to "MM"
    }
  };

  const handleProfileClick = () => {
    navigate(`/user-profile/${profileData?.id}`);
    setDropdownOpen(false);
  };
  return (
    <header className="relative bg-[#FFFFFF] text-[#000000] h-[68px] p-4 shadow-md flex justify-between items-center">
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black opacity-60 z-30"></div>
      )}
      {logoutModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black opacity-60 z-30"></div>
      )}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="w-12 h-12 mr-2" />
        <h6 className="size-[18px} font-[400]">Mingalar Hninthar</h6>
      </div>

      <div className="flex items-center mr-4">
        <div
          className=" border-2 border-[#54C38A] rounded-md shadow-sm px-4 py-1.5 cursor-pointer mr-4 flex items-center"
          onClick={toggleLanguageIcon}
        >
          <img src={languageIcon} alt="Language Change" className="w-6 h-6" />
          <span className="ml-2 text-sm font-semibold select-none">
            {languageText}
          </span>
        </div>
        <div className=" rounded-full w-10 h-10 flex items-center justify-center">
          <img className="w-10 h-10" src={profileData?.image} alt="profile" />
        </div>
        <div className="text-left ml-2 mr-4">
          <p className="font-semibold">{profileData?.name}</p>
          <p className="text-sm">{profileData?.user_role?.name}</p>
        </div>
        <div className=" cursor-pointer" onClick={toggleDropdown}>
          <img
            src={dropdownIcon}
            alt="Dropdown Icon"
            className={dropdownOpen ? "rotate-180" : ""}
          />
        </div>
        {dropdownOpen && (
          <div className="absolute right-2 top-17 bg-white border border-gray-200 rounded-md shadow-lg w-48">
            <ul className="py-1.5">
              <li className="py-1 border-b-1 border-b-[#DDDDDD]">
                <div
                  onClick={handleProfileClick}
                  className="w-full text-left px-3 py-1 cursor-pointer"
                >
                  <img
                    src={userProfile}
                    alt="Change Password"
                    className="w-6 h-6 inline-block"
                  />
                  <span className="ml-2">Profile</span>
                </div>
              </li>
              <li className="py-1 border-b-1 border-b-[#DDDDDD]">
                <div
                  className="w-full flex text-left px-3 py-1 cursor-pointer"
                  onClick={() => {
                    setModalOpen(true), setDropdownOpen(false);
                  }}
                >
                  <img
                    src={changePsssword}
                    alt="Change Password"
                    className="w-5 h-5 inline-block"
                  />
                  <span className="ml-2">Change Password</span>
                </div>
              </li>
              <li className="py-1">
                <div
                  className="w-full text-left px-3 py-1 cursor-pointer"
                  onClick={() => {
                    setLogoutModalOpen(true), setDropdownOpen(false);
                  }}
                >
                  <img
                    src={logout}
                    alt="Logout"
                    className="w-4 h-4 inline-block"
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
  );
};

export default Header;
