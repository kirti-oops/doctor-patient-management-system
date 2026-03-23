"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FaCalendarAlt, FaClock, FaRedoAlt } from "react-icons/fa";

export default function SlotForm({ doctorId }) {
  const [form, setForm] = useState({
    specificDate: "",
    recurringDay: "",
    startTime: "",
    endTime: "",
    duration: "",
    maxPatients: "",
  });

  const generateSlots = () => {
    if (!form.startTime || !form.endTime || !form.duration) {
      toast.error("Fill all required fields");
      return;
    }

    let start = new Date(`2024-01-01T${form.startTime}`);
    let end = new Date(`2024-01-01T${form.endTime}`);

    let slots =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];

    while (start < end) {
      slots.push({
        doctorId: Number(doctorId),
        date: form.specificDate,
        recurringDay: form.recurringDay,
        time: start.toTimeString().slice(0, 5),
        maxPatients: Number(form.maxPatients),
        booked: 0,
      });

      start.setMinutes(
        start.getMinutes() + Number(form.duration)
      );
    }

    localStorage.setItem("doctorSlots", JSON.stringify(slots));

    toast.success("Slots Generated Successfullys");
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">

      <h2 className="text-2xl font-bold text-blue-700 mb-6">
        Create Slots
      </h2>

      {/* Specific Date */}
      <div className="mb-4">
        <label className="flex items-center gap-2 text-sm font-medium">
          <FaCalendarAlt /> Specific Date
        </label>
        <input
          type="date"
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, specificDate: e.target.value })
          }
        />
      </div>

      {/* Recurring Day */}
      <div className="mb-4">
        <label className="flex items-center gap-2 text-sm font-medium">
          <FaRedoAlt /> Recurring Day
        </label>
        <select
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, recurringDay: e.target.value })
          }
        >
          <option value="">Select Day</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Sunday</option>
        </select>
      </div>

      {/* Start Time */}
      <div className="mb-4">
        <label className="flex items-center gap-2 text-sm font-medium">
          <FaClock /> Start Time
        </label>
        <input
          type="time"
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, startTime: e.target.value })
          }
        />
      </div>

      {/* End Time */}
      <div className="mb-4">
        <label className="flex items-center gap-2 text-sm font-medium">
          <FaClock /> End Time
        </label>
        <input
          type="time"
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, endTime: e.target.value })
          }
        />
      </div>

      {/* Duration */}
      <div className="mb-4">
        <label className="text-sm font-medium">
          Slot Duration (Minutes)
        </label>
        <input
          type="number"
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, duration: e.target.value })
          }
        />
      </div>

      {/* Max Patients */}
      <div className="mb-4">
        <label className="text-sm font-medium">
          Max Patients Per Slot
        </label>
        <input
          type="number"
          className="w-full border p-2 rounded mt-1"
          onChange={(e) =>
            setForm({ ...form, maxPatients: e.target.value })
          }
        />
      </div>

      <button
        onClick={generateSlots}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Generate Slots
      </button>
    </div>
  );
}