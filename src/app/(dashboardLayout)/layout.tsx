import Sidebar from "@/components/shared/Sidebar";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex gap-5">
      <Sidebar />
      {children}
    </div>
  );
};

export default layout;
