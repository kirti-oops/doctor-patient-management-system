"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import Sidebar from "@/components/DoctorSidebar";

export default function DoctorLogin() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    password: "",
  });

  // Auto redirect if already logged in
  {/*useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser && currentUser.role === "doctor") {
      router.push("/dashboard/doctor");
    }
  }, []);*/}

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.password) {
      toast.error("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const doctor = users.find(
      (u) =>
        u.name === form.name &&
        u.password === form.password &&
        u.role === "doctor"
    );

    if (!doctor) {
      toast.error("Invalid Doctor Name or Password ❌");
      return;
    }

    localStorage.setItem("doctorUser", JSON.stringify(doctor));

    toast.success("Doctor Login Successful ");

    router.push("/doctor1/dashboard");
  };

  return (
   
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1581595219319-3b8b8e8c1e94?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/70"></div>

      <div className="relative w-full max-w-md p-10 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl text-white">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-wide">
            Doctor Login
          </h1>
          <p className="text-gray-200 mt-2">
            Welcome back! Please login to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-sm">Full Name</label>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          </div>

          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-2 p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300 transition"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
          </div>

          <button className="w-full bg-white text-blue-700 font-semibold py-3 rounded-xl hover:scale-105 transition duration-300 shadow-lg">
            Login
          </button>

         

        </form>
      </div>
    </div>
    
  );
}