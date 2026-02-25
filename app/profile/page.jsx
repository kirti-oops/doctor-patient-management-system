"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  //  Load Current User
  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  //  Handle Input Change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  //  Handle Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setUser({ ...user, profileImage: reader.result });
    };

    reader.readAsDataURL(file);
  };

  //  Save Updated Profile
  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id === user.id ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(user));

    toast.success("Profile Updated Successfully ");
    setEditMode(false);
  };

  if (!user) return null;

 return (
  <ProtectedRoute>
    <div className="flex min-h-screen">

      {/* Sidebar stays exactly same */}
      <Sidebar />

      {/* Main Section with Background */}
      <main
        className="relative flex-1 flex justify-center items-center p-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Profile Card */}
        <div className="relative w-full max-w-xl bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-10 text-white">

          <h1 className="text-4xl font-bold text-center mb-8">
            Patient Profile
          </h1>

          {/* Profile Image */}
          <div className="flex flex-col items-center mb-6">
            <img
              src={
                user.profileImage ||
                "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />

            {editMode && (
  <div className="mt-4 text-center">

    <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white text-sm shadow-md transition">
      Upload New Photo
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </label>

  </div>
)}
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="text-sm">Full Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              disabled={!editMode}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl bg-white/30 outline-none"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full mt-1 p-3 rounded-xl bg-white/30 outline-none"
            />
          </div>

          {/* Mobile */}
          <div className="mb-6">
            <label className="text-sm">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={user.mobile}
              disabled={!editMode}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl bg-white/30 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            {editMode ? (
              <>
                <button
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-green-400 to-green-600 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
                >
                  Save Changes
                </button>

                <button
                  onClick={() => setEditMode(false)}
                  className="w-full bg-gradient-to-r from-gray-400 to-gray-600 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="w-full bg-gradient-to-r from-blue-400 to-blue-600 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
              >
                Edit Profile
              </button>
            )}
          </div>

        </div>
      </main>
    </div>
  </ProtectedRoute>
);

}