"use client";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";


export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });


const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email === form.email &&
        u.password === form.password
    );

    if (!user) {
      toast.error("Invalid Email or Password ❌");
      return;
    }
    //  Store current logged in user
   // store user based on role
if (user.role === "doctor") {
  localStorage.setItem("doctorUser", JSON.stringify(user));
} else {
  localStorage.setItem("patientUser", JSON.stringify(user));
}

    toast.success("Login Successful ");

    //  Role Based Redirect (future ready)
    if (user.role === "doctor") {
      router.push("/doctor1/dashboard");
    } else if(user.role==="patient"){
      router.push("/patient/dashboard");

    }

   
  };

  return (
   
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/70"></div>

      {/* Login Card */}
      <div className="relative w-full max-w-md p-10 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl text-white animate-fadeIn">

        {/* Logo Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-wide">
            MediCare
          </h1>
          <p className="text-gray-200 mt-2">
            Welcome back! Please login to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-sm">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300 transition"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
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

          {/* Remember & Forgot */}
          <div className="flex justify-between text-sm text-gray-200">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <Link href="#" className="text-blue-300 hover:text-blue-200 underline transition font-semibold">
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button className="w-full bg-white text-blue-700 font-semibold py-3 rounded-xl hover:scale-105 transition duration-300 shadow-lg">
            Login
          </button>

          {/* Signup Link */}
          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-blue-300 hover:text-blue-200 underline transition">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  
  );
}