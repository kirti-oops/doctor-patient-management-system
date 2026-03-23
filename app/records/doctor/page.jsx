"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { FaClock, FaCalendarAlt } from "react-icons/fa";

export default function Records() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];
    setSlots(data);
  }, []);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            Slot Records
          </h1>

          {slots.map((slot, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow mb-4"
            >
              <p className="flex items-center gap-2">
                <FaCalendarAlt /> {slot.date || "N/A"}
              </p>

              <p className="flex items-center gap-2 mt-2">
                <FaClock /> {slot.time}
              </p>

              <p className="mt-2">
                {slot.booked}/{slot.maxPatients} Booked
              </p>
            </div>
          ))}
        </main>
      </div>
    </ProtectedRoute>
  );
}