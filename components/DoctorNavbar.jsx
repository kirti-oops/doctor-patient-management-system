"use client";
import { FaUserMd } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <div className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-2 text-xl font-bold">
        <FaUserMd /> Medicare
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("currentUser");
          router.push("/");
        }}
        className="bg-white text-blue-700 px-4 py-1 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}