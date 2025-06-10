import React, { ReactNode } from "react";
import Header from "../layout/Header";
import Sidebar from "../layout/sidebar/Sidebar";
import { useSelector } from "react-redux";
// import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";

const DefaultLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isOpen = useSelector((state: RootState) => state.sidebar);
  // const dispatch = useDispatch();

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div
        className={`${
          isOpen ? "ml-[250px]" : "ml-[90px] md:ml-[90px]"
        } w-full  overflow-x-hidden transition-[margin]  duration-300 ease-in-out`}
      >
        <Header />

        <main className="relative  top-[55px] mx-auto">{children}</main>
      </div>
    </div>
  );
};

export default DefaultLayout;
