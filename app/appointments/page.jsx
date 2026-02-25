"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import toast from "react-hot-toast";

import {
  FaUser,
  FaPhone,
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaNotesMedical,
} from "react-icons/fa";

export default function AppointmentPage() {
  const searchParams = useSearchParams();
  const doctorFromURL = searchParams.get("doctor");
  const router = useRouter();

  const [form, setForm] = useState({
    patientName: "",
    mobile: "",
    doctor: doctorFromURL || "",
    date: "",
    time: "",
    reason: "",
  });

  useEffect(() => {
    if (doctorFromURL) {
      setForm((prev) => ({
        ...prev,
        doctor: doctorFromURL,
      }));
    }
  }, [doctorFromURL]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
    !form.patientName ||
    !form.mobile ||
    !form.doctor ||
    !form.date ||
    !form.time
  ) {
    toast.error("Please fill all required fields");
    return;
  }

  if (form.mobile.length !== 10) {
    toast.error("Mobile number must be 10 digits");
    return;
  }

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  if (!currentUser) {
    toast.error("Please login first");
    return;
  }

  const existingAppointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

  //  Prevent duplicate booking (same doctor, date & time)
  const alreadyBooked = existingAppointments.find(
    (app) =>
      app.userId === currentUser.id &&
      app.doctor === form.doctor &&
      app.date === form.date &&
      app.time === form.time
  );

  if (alreadyBooked) {
    toast.error("You already booked this slot");
    return;
  }

  const newAppointment = {
    id: Date.now(),
    userId: currentUser.id,
    patientName: form.patientName,
    mobile: form.mobile,
    doctor: form.doctor,
    date: form.date,
    time: form.time,
    reason: form.reason,
    status: "Pending", //  important for real-time cards
    createdAt: new Date().toISOString(),
  };

  const updatedAppointments = [
    ...existingAppointments,
    newAppointment,
  ];

  localStorage.setItem(
    "appointments",
    JSON.stringify(updatedAppointments)
  );

  toast.success("Appointment Booked Successfully ");

  setTimeout(() => {
    router.push("/dashboard");
  }, 1500);

  setForm({
    patientName: "",
    mobile: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });
};

    
  return (
    <ProtectedRoute>
    <button
        onClick={() => router.back()}
        className="mb-6 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        ← Back
      </button>
      <div
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580281657527-47b5f6d1b1d7?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/70"></div>

        {/* Card */}
        <div className="relative w-full max-w-2xl bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/30 text-white">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Book Appointment
          </h1>

          <form onSubmit={handleSubmit} className="grid gap-5">

            {/* Patient Name */}
            <div className="flex items-center bg-white/30 rounded-xl px-3">
              <FaUser className="mr-3 text-blue-200" />
              <input
                type="text"
                placeholder="Patient Name"
                value={form.patientName}
                className="w-full p-3 bg-transparent outline-none placeholder-gray-200"
                onChange={(e) =>
                  setForm({ ...form, patientName: e.target.value })
                }
              />
            </div>

            {/* Mobile */}
            <div className="flex items-center bg-white/30 rounded-xl px-3">
              <FaPhone className="mr-3 text-blue-200" />
              <input
                type="number"
                placeholder="Mobile Number"
                value={form.mobile}
                className="w-full p-3 bg-transparent outline-none placeholder-gray-200"
                onChange={(e) =>
                  setForm({ ...form, mobile: e.target.value })
                }
              />
            </div>

            {/* Doctor */}
            <div className="flex items-center bg-white/30 rounded-xl px-3">
              <FaUserMd className="mr-3 text-blue-200" />
              <input
                type="text"
                placeholder="Doctor Name"
                value={form.doctor}
                readOnly={doctorFromURL ? true : false}
                className="w-full p-3 bg-transparent outline-none placeholder-gray-200"
                onChange={(e) =>
                  setForm({ ...form, doctor: e.target.value })
                }
              />
            </div>

            {/* Date & Time */}
            <div className="grid md:grid-cols-2 gap-4">

              <div className="flex items-center bg-white/30 rounded-xl px-3">
                <FaCalendarAlt className="mr-3 text-blue-200" />
                <input
                  type="date"
                  value={form.date}
                  className="w-full p-3 bg-transparent outline-none"
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />
              </div>

              <div className="flex items-center bg-white/30 rounded-xl px-3">
                <FaClock className="mr-3 text-blue-200" />
                <input
                  type="time"
                  value={form.time}
                  className="w-full p-3 bg-transparent outline-none"
                  onChange={(e) =>
                    setForm({ ...form, time: e.target.value })
                  }
                />
              </div>

            </div>

            {/* Reason */}
            <div className="flex items-start bg-white/30 rounded-xl px-3">
              <FaNotesMedical className="mr-3 mt-3 text-blue-200" />
              <textarea
                rows="3"
                placeholder="Reason for Visit"
                value={form.reason}
                className="w-full p-3 bg-transparent outline-none placeholder-gray-200"
                onChange={(e) =>
                  setForm({ ...form, reason: e.target.value })
                }
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-4 bg-white text-blue-700 font-semibold py-3 rounded-xl hover:scale-105 transition duration-300 shadow-lg"
            >
              Confirm Appointment
            </button>

          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}