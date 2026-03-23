"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  FaUserMd,
  FaCalendarAlt,
  FaPrescriptionBottleAlt,
  FaSignOutAlt,
  FaHeartbeat,
} from "react-icons/fa";

export default function DoctorSidebar() {
  const router = useRouter();

 const handleLogout = () => {
    localStorage.removeItem("doctorUser");
    toast.success("Logged out successfully");
    router.replace("/");
  };

  return (
    <div className="w-64 bg-blue-800 text-white p-6 hidden md:block">

      <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <FaUserMd /> CareConnect+
      </h2>

      <ul className="space-y-6">

        <li>
          <Link href="/doctor1/dashboard" className="flex gap-2">
            <FaUserMd /> Dashboard
          </Link>
        </li>

        <li>
          <Link href="/doctor1/slots" className="flex gap-2" onClick={()=>router.push("/doctor1/slots")}>
            <FaCalendarAlt /> Manage Slots
          </Link>
        </li>

        <li>
          <Link href="/doctor1/reports" className="flex gap-2" onClick={()=>router.push("/doctor1/reports")}>
            <FaPrescriptionBottleAlt /> Test Reports
          </Link>
        </li>

         <li>
          <Link href="/doctor1/vitals" className="flex gap-2" onClick={()=>router.push("/doctor1/vitals")}>
            <FaHeartbeat /> Vital Sign
          </Link>
        </li>

       
           <li 
           className="flex items-center gap-3 cursor-pointer text-red-300 hover:text-red-400" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
          
        </li>
        

      </ul>
    </div>
  );
}