"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaHome, FaUserMd, FaCalendarAlt, FaFileMedical, FaUser, FaSignOutAlt } from "react-icons/fa";
export default function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    toast.success("Logged out successfully");
    router.replace("/");
  };

  return (
    <aside className="w-64 bg-blue-800 text-white p-6 hidden md:block">
      <h2 className="text-2xl font-bold mb-8">CareConnect+</h2>

      <ul className="space-y-5 text-lg">
        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300" onClick={() => router.push("/dashboard")}>
          <FaHome /> Dashboard
        </li>
        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300" onClick={()=> router.push("/appointments")}>
          <FaCalendarAlt /> Appointments
        </li>
        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300" onClick={()=>router.push("/records")}>
          <FaFileMedical /> Records
        </li>
        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300" onClick={()=>router.push("/profile")}>
          <FaUser /> Profile
        </li>
        <li className="flex items-center gap-3 cursor-pointer text-red-300 hover:text-red-400" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </li>
         </ul>
    </aside>
  );
}