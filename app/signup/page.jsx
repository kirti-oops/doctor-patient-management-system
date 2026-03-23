"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.mobile || !form.password) {
      toast.error("All fields are required");
      return;
    }

    if (form.mobile.length !== 10) {
      toast.error("Mobile number must be 10 digits");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    const existingUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  const userExists = existingUsers.find(
    (user) => user.email === form.email
  );

  if (userExists) {
    toast.error("User already exists");
    return;
  }

  const newUser = {
    id: Date.now(),
    name: form.name,
    email: form.email,
    mobile: form.mobile,
    password: form.password,
   createdAt: new Date().toISOString(),
   role:"patient",
  };

  // Save to localStorage
  const updatedUsers = [...existingUsers, newUser];

  localStorage.setItem("users", JSON.stringify(updatedUsers));
  toast.success("Signup Successful");
  router.push("/login/patient");
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/70"></div>

      {/* Signup Card */}
      <div className="relative w-full max-w-md p-10 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl text-white">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">MediCare</h1>
          <p className="text-gray-200 mt-2">
            Create your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
         <label className="text-sm">Full Name</label>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
             <label className="text-sm">Email Address</label>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
             <label className="text-sm">Mobile Number</label>
          <input
            type="number"
            placeholder="Mobile Number"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, mobile: e.target.value })
            }
          />
             <label className="text-sm">Password</label>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
             <label className="text-sm">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 rounded-xl bg-white/30 placeholder-gray-200 outline-none focus:ring-2 focus:ring-blue-300"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />

          <button className="w-full bg-white text-blue-700 font-semibold py-3 rounded-xl hover:scale-105 transition duration-300 shadow-lg">
            Sign Up
          </button>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link
              href="/login/patient"
              className="text-blue-300 hover:text-blue-200 underline"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}