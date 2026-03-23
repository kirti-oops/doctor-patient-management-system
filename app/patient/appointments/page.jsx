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
  const doctorName = searchParams.get("doctor");
  const doctorId = searchParams.get("doctorId");
  const router = useRouter();

  const [doctorSlots, setDoctorSlots] = useState(null);

  const [form, setForm] = useState({
    patientName: "",
    mobile: "",
    doctor:  "",
    date: "",
    time: "",
    reason: "",
  });

 

   useEffect(() => {
  if (!doctorId && !doctorName) return;

  const storedSlots =
    JSON.parse(localStorage.getItem("doctorSlots")) || [];

  const found = storedSlots.find(
    (d) =>
      Number(d.doctorId) === Number(doctorId) ||
      d.doctorName === doctorName
  );

  if (!found || !found.slots || found.slots.length === 0) {
    toast.error("Doctor has not created slots yet");
    return;
  }

  setDoctorSlots(found);

  setForm((prev) => ({
    ...prev,
    doctor: found.doctorName || doctorName,
  }));

}, [doctorId, doctorName]);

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

    const existingAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    // 🔥 Check duplicate booking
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

    // 🔥 Check slot capacity
    const storedSlots =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];

    const doctorIndex = storedSlots.findIndex(
      (d) => d.doctorId === Number(doctorId)
    );

    const slotIndex =
      storedSlots[doctorIndex].slots.findIndex(
        (s) => s.time === form.time
      );

    const slot =
      storedSlots[doctorIndex].slots[slotIndex];

    if (slot.booked >= storedSlots[doctorIndex].maxPatients) {
      toast.error(
        "Select other timing, this time doctor is busy"
      );
      return;
    }

    // Increase booked count
    slot.booked += 1;

    localStorage.setItem(
      "doctorSlots",
      JSON.stringify(storedSlots)
    );

    const newAppointment = {
      id: Date.now(),
      userId: currentUser.id,
      ...form,
      status: "Upcoming",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "appointments",
      JSON.stringify([
        ...existingAppointments,
        newAppointment,
      ])
    );

    toast.success("Appointment Booked Successfully");

    setTimeout(() => {
      router.push("/patient/dashboard");
    }, 1500);
  };

  return (
    <ProtectedRoute>
      <button
        onClick={() => router.back()}
        className="mb-6 bg-gray-700 text-white px-4 py-2 rounded-lg"
      >
        ← Back
      </button>

     <div className="min-h-screen flex items-center justify-center px-4 
bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">

        <div className="relative w-full max-w-2xl bg-white/20 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border text-white">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Book Appointment
          </h1>

          <form onSubmit={handleSubmit} className="grid gap-5">

            {/* Name */}
            <div className="flex items-center bg-white/30 rounded-xl px-3">
              <FaUser className="mr-3 text-blue-200" />
              <input
                type="text"
                placeholder="Patient Name"
                value={form.patientName}
                className="w-full p-3 bg-transparent outline-none"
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
                className="w-full p-3 bg-transparent outline-none"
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
                value={form.doctor}
                readOnly
                className="w-full p-3 bg-transparent outline-none"
              />
            </div>

            {/* Date */}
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

            {/* 🔥 SLOT SELECTION INSTEAD OF TIME INPUT */}
            {doctorSlots && (
              <div>
                <label className="block mb-2">
                  Select Time Slot
                </label>

                <div className="flex flex-wrap gap-3">
                  {doctorSlots.slots.map((slot, index) => {
                    const isFull =
                      slot.booked >= doctorSlots.maxPatients;

                    return (
                      <button
                        type="button"
                        key={index}
                        disabled={isFull}
                        onClick={() =>
                          setForm({
                            ...form,
                            time: slot.time,
                          })
                        }
                        className={`px-4 py-2 rounded-full ${
                          form.time === slot.time
                            ? "bg-blue-600 text-white"
                            : "bg-white text-blue-700"
                        } ${
                          isFull
                            ? "opacity-50 cursor-not-allowed"
                            : ""
                        }`}
                      >
                        {slot.time}
                        <span className="ml-2 text-xs">
                          ({slot.booked}/
                          {doctorSlots.maxPatients})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reason */}
            <div className="flex items-start bg-white/30 rounded-xl px-3">
              <FaNotesMedical className="mr-3 mt-3 text-blue-200" />
              <textarea
                rows="3"
                placeholder="Reason for Visit"
                value={form.reason}
                className="w-full p-3 bg-transparent outline-none"
                onChange={(e) =>
                  setForm({ ...form, reason: e.target.value })
                }
              ></textarea>
            </div>

           <button
  type="submit"
  className="mt-6 bg-blue-600 text-white font-semibold py-3 rounded-xl 
  hover:bg-blue-700 transition-all duration-300 shadow-md"
>
  Confirm Appointment
</button>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}