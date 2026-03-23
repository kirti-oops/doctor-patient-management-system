"use client";

import DoctorSidebar from "./DoctorSidebar";

export default function Layout({ children }) {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <DoctorSidebar />

      <div className="flex-1 p-8">
        {children}
      </div>

    </div>
  );
}