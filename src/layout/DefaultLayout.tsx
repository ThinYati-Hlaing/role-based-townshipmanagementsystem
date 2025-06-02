import React, { ReactNode } from "react";
import Header from "../layout/Header";
import Sidebar from "../layout/sidebar/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "../redux/store";

const DefaultLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  // const isOpen = useSelector((state: RootState) => state.sidebar);
  // const dispatch = useDispatch();

  return (
    <div className="flex min-h-screen w-auto flex-col">
      <Header />
      <div className="flex flex-1 ">
        <Sidebar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
};

export default DefaultLayout;
