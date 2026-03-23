"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaRedoAlt,
} from "react-icons/fa";
import toast from "react-hot-toast";

export default function DoctorProfile() {
  const router = useRouter();
  const currentUser =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("currentUser"))
      : null;

  const [form, setForm] = useState({
    specificDate: "",
    recurringDay: "",
    startTime: "",
    endTime: "",
    slotDuration: "",
    appointmentType: "individual",
    maxPatients: "",
  });

  const [previewSlots, setPreviewSlots] = useState([]);

  const generateSlots = () => {
    if (!form.startTime || !form.endTime || !form.slotDuration) {
      toast.error("Fill all required fields");
      return;
    }

    let start = new Date(`2024-01-01T${form.startTime}`);
    let end = new Date(`2024-01-01T${form.endTime}`);
    let slots = [];

    while (start < end) {
      slots.push({
        doctorId: currentUser?.id,
        date: form.specificDate,
        day: form.recurringDay,
        time: start.toTimeString().slice(0, 5),
        maxPatients: Number(form.maxPatients),
        booked: 0,
        type: form.appointmentType,
      });

      start.setMinutes(
        start.getMinutes() + Number(form.slotDuration)
      );
    }

    setPreviewSlots(slots);
    localStorage.setItem("doctorSlots", JSON.stringify(slots));

    toast.success("Slots Generated Successfully 💙");
  };

  return (
    <div className="min-h-screen bg-blue-50 p-10">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Doctor Slot Management
        </h1>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="flex items-center gap-2">
              <FaCalendarAlt /> Specific Date
            </label>
            <input
              type="date"
              className="input"
              onChange={(e) =>
                setForm({ ...form, specificDate: e.target.value })
              }
            />
          </div>

          <div>
            <label className="flex items-center gap-2">
              <FaRedoAlt /> Recurring Day
            </label>
            <select
              className="input"
              onChange={(e) =>
                setForm({ ...form, recurringDay: e.target.value })
              }
            >
              <option value="">Select</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <FaClock /> Start Time
            </label>
            <input
              type="time"
              className="input"
              onChange={(e) =>
                setForm({ ...form, startTime: e.target.value })
              }
            />
          </div>

          <div>
            <label className="flex items-center gap-2">
              <FaClock /> End Time
            </label>
            <input
              type="time"
              className="input"
              onChange={(e) =>
                setForm({ ...form, endTime: e.target.value })
              }
            />
          </div>

          <div>
            <label>Slot Duration (minutes)</label>
            <input
              type="number"
              className="input"
              onChange={(e) =>
                setForm({ ...form, slotDuration: e.target.value })
              }
            />
          </div>

          <div>
            <label className="flex items-center gap-2">
              <FaUsers /> Max Patients per Slot
            </label>
            <input
              type="number"
              className="input"
              onChange={(e) =>
                setForm({ ...form, maxPatients: e.target.value })
              }
            />
          </div>

          <div>
            <label>Appointment Type</label>
            <select
              className="input"
              onChange={(e) =>
                setForm({ ...form, appointmentType: e.target.value })
              }
            >
              <option value="individual">Individual</option>
              <option value="group">Group</option>
            </select>
          </div>

        </div>

        <button
          onClick={generateSlots}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl"
        >
          Generate Slots
        </button>

        {/* Preview */}
        {previewSlots.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-blue-600 mb-4">
              Slot Preview
            </h2>

            <div className="grid grid-cols-3 gap-4">
              {previewSlots.map((slot, index) => (
                <div
                  key={index}
                  className="bg-blue-100 p-4 rounded-xl shadow"
                >
                  <p className="font-semibold">{slot.time}</p>
                  <p>
                    {slot.booked}/{slot.maxPatients} booked
                  </p>
                  <p className="text-sm">{slot.type}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}