"use client";

import { useState, useEffect } from "react";
import DoctorSidebar from "@/components/DoctorSidebar";
import toast from "react-hot-toast";

import {
  FaClock,
  FaTrash,
  FaUserMd,
  FaCalendarAlt
} from "react-icons/fa";

export default function ManageSlots() {

  const [doctor, setDoctor] = useState(null);

  const [date, setDate] = useState("");
  const [recurringDay, setRecurringDay] = useState("");
  const [appointmentType, setAppointmentType] = useState("individual");

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [duration, setDuration] = useState(15);
  const [maxPatients, setMaxPatients] = useState(5);

  const [slots, setSlots] = useState([]);

  const loadSlots = () => {

    const currentDoctor =
      JSON.parse(localStorage.getItem("doctorUser")) || {};

    setDoctor(currentDoctor);

    const storedSlots =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];

    const doctorSlots = storedSlots.find(
      (d) => d.doctorId === currentDoctor?.id
    );

    if (doctorSlots) {
      setSlots(doctorSlots.slots);
    }
  };

  useEffect(() => {

    loadSlots();

    window.addEventListener("storage", loadSlots);

    return () =>
      window.removeEventListener("storage", loadSlots);

  }, []);

  // Convert time to minutes

  const timeToMinutes = (time) => {
    const [h, m] = time.split(":");
    return parseInt(h) * 60 + parseInt(m);
  };

  const minutesToTime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;

    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}`;
  };

  // Generate Slots

  const generateSlots = () => {

    if (!doctor) {
      toast.error("Doctor not found");
      return;
    }

    if (!startTime || !endTime) {
      toast.error("Select start and end time");
      return;
    }

    let start = timeToMinutes(startTime);
    let end = timeToMinutes(endTime);

    const newSlots = [];

    while (start < end) {

      newSlots.push({
        time: minutesToTime(start),
        booked: 0
      });

      start += parseInt(duration);
    }

    const slotData = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      date,
      recurringDay,
      appointmentType,
      maxPatients,
      slots: newSlots
    };

    let storedSlots =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];

    const index = storedSlots.findIndex(
      (d) => d.doctorId === doctor.id
    );

    if (index === -1) {
      storedSlots.push(slotData);
    } else {
      storedSlots[index] = slotData;
    }

    localStorage.setItem(
      "doctorSlots",
      JSON.stringify(storedSlots)
    );

    setSlots(newSlots);

    toast.success("Slots Generated");
  };

  // Delete Slot

  const deleteSlot = (index) => {

    const updated = [...slots];

    updated.splice(index, 1);

    setSlots(updated);

    let storedSlots =
      JSON.parse(localStorage.getItem("doctorSlots")) || [];

    const doctorIndex = storedSlots.findIndex(
      (d) => d.doctorId === doctor.id
    );

    if (doctorIndex !== -1) {
      storedSlots[doctorIndex].slots = updated;
    }

    localStorage.setItem(
      "doctorSlots",
      JSON.stringify(storedSlots)
    );

    toast.success("Slot Deleted");
  };

  // Stats

  const total = slots.length;
  const booked = slots.filter(s => s.booked > 0).length;
  const available = total - booked;

  return (

    <div className="flex min-h-screen bg-gray-100">

      <DoctorSidebar />

      <main className="flex-1 p-8">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FaUserMd />
            {doctor?.name || "Doctor"} Slots
          </h1>

          <span className="text-gray-500 flex items-center gap-2">
            <FaCalendarAlt />
            {date || "Select Date"}
          </span>

        </div>

        {/* Stats Cards */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
            <p>Total Slots</p>
            <h2 className="text-2xl font-bold">{total}</h2>
          </div>

          <div className="bg-green-600 text-white p-6 rounded-xl shadow">
            <p>Available</p>
            <h2 className="text-2xl font-bold">{available}</h2>
          </div>

          <div className="bg-red-500 text-white p-6 rounded-xl shadow">
            <p>Booked</p>
            <h2 className="text-2xl font-bold">{booked}</h2>
          </div>

        </div>

        {/* Slot Settings */}

        <div className="bg-white p-6 rounded-xl shadow grid md:grid-cols-7 gap-4 mb-8">

          <input
            type="date"
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded"
          />

          <select
            onChange={(e) => setRecurringDay(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Recurring Day</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>

          <input
            type="time"
            onChange={(e) => setStartTime(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="time"
            onChange={(e) => setEndTime(e.target.value)}
            className="border p-2 rounded"
          />

          <select
            onChange={(e) => setDuration(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="10">10 min</option>
            <option value="15">15 min</option>
            <option value="30">30 min</option>
          </select>

          <select
            onChange={(e) => setAppointmentType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="individual">Individual</option>
            <option value="group">Group</option>
          </select>

          <button
            onClick={generateSlots}
            className="bg-blue-600 text-white rounded-lg"
          >
            Generate
          </button>

        </div>

        {/* Slot Cards */}

        <div className="grid md:grid-cols-4 gap-5">

          {slots.length === 0 && (
            <p className="text-gray-500">
              No slots created yet
            </p>
          )}

          {slots.map((slot, index) => {

            const isFull = slot.booked >= maxPatients;

            return (

              <div
                key={index}
                className={`p-4 rounded-xl shadow flex justify-between items-center ${
                  isFull
                    ? "bg-red-100"
                    : "bg-white"
                }`}
              >

                <div>

                  <p className="flex items-center gap-2 font-semibold">
                    <FaClock />
                    {slot.time}
                  </p>

                  <p className="text-sm text-gray-500">
                    {slot.booked}/{maxPatients}
                  </p>

                </div>

                <button
                  onClick={() => deleteSlot(index)}
                  className="text-red-500"
                >
                  <FaTrash />
                </button>

              </div>

            );

          })}

        </div>

      </main>

    </div>

  );
}