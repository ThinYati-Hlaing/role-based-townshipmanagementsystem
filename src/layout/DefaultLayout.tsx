import React, { ReactNode } from "react";
import Header from "../layout/Header";
import Sidebar from "../layout/sidebar/Sidebar";

const DefaultLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-auto flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1  bg-gray-100">{children}</main>
      </div>
    </div>
  );
};

export default DefaultLayout;
