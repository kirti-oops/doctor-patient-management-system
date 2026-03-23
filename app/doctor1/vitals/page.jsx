"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/DoctorSidebar";
import toast from "react-hot-toast";
import {
  FaHeartbeat,
  FaUser,
  FaCalendarAlt,
  FaTrash
} from "react-icons/fa";

export default function VitalSection() {

  const [form, setForm] = useState({
    patientName: "",
    bp: "",
    heartRate: "",
    temperature: "",
    weight: "",
    oxygen: "",
    date: ""
  });

  const [vitals, setVitals] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("vitals")) || [];
    setVitals(data);
  }, []);

  const addVital = () => {

    if (!form.patientName || !form.bp) {
      toast.error("Fill all fields");
      return;
    }

    const doctor =
      JSON.parse(localStorage.getItem("doctorUser"));

    const newVital = {
      ...form,
      doctor: doctor?.name,
      id: Date.now()
    };

    const updated = [...vitals, newVital];

    setVitals(updated);

    localStorage.setItem(
      "vitals",
      JSON.stringify(updated)
    );

    toast.success("Vital Added");

    setForm({
      patientName: "",
      bp: "",
      heartRate: "",
      temperature: "",
      weight: "",
      oxygen: "",
      date: ""
    });

  };

  const deleteVital = (index) => {

    const updated = vitals.filter(
      (_, i) => i !== index
    );

    setVitals(updated);

    localStorage.setItem(
      "vitals",
      JSON.stringify(updated)
    );

    toast.success("Vital Deleted");

  };

  return (

    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TITLE */}

        <h2 className="text-xl font-bold text-red-600 mb-6 flex items-center gap-2">
          <FaHeartbeat />
          Vital Signs
        </h2>

        {/* FORM */}

        <div className="bg-white p-6 rounded-xl shadow mb-6">

          <div className="grid md:grid-cols-3 gap-3">

            <input
              placeholder="Patient Name"
              value={form.patientName}
              onChange={(e) =>
                setForm({
                  ...form,
                  patientName: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              placeholder="Blood Pressure (120/80)"
              value={form.bp}
              onChange={(e) =>
                setForm({
                  ...form,
                  bp: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              placeholder="Heart Rate"
              value={form.heartRate}
              onChange={(e) =>
                setForm({
                  ...form,
                  heartRate: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              placeholder="Temperature"
              value={form.temperature}
              onChange={(e) =>
                setForm({
                  ...form,
                  temperature: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              placeholder="Weight"
              value={form.weight}
              onChange={(e) =>
                setForm({
                  ...form,
                  weight: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              placeholder="Oxygen Level"
              value={form.oxygen}
              onChange={(e) =>
                setForm({
                  ...form,
                  oxygen: e.target.value
                })
              }
              className="inputStyle"
            />

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({
                  ...form,
                  date: e.target.value
                })
              }
              className="inputStyle"
            />

          </div>

          <button
            onClick={addVital}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Add Vital
          </button>

        </div>

        {/* VITAL CARDS */}

        <div className="grid md:grid-cols-2 gap-6">

          {vitals.map((v, i) => (

            <div
              key={i}
              className="bg-white border rounded-xl shadow p-5"
            >

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-3">

                  <div className="bg-red-100 p-2 rounded-lg">
                    <FaHeartbeat className="text-red-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {v.patientName}
                    </h3>

                    <p className="text-sm text-gray-500">
                       {v.doctor}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => deleteVital(i)}
                  className="text-red-600"
                >
                  <FaTrash />
                </button>

              </div>

              <div className="bg-red-50 p-3 rounded-lg grid grid-cols-2 gap-3">

                <div>
                  <p className="text-xs text-gray-500">
                    Blood Pressure
                  </p>
                  <p className="font-semibold">
                    {v.bp}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Heart Rate
                  </p>
                  <p>{v.heartRate}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Temperature
                  </p>
                  <p>{v.temperature}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Weight
                  </p>
                  <p>{v.weight}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Oxygen
                  </p>
                  <p>{v.oxygen}%</p>
                </div>

              </div>

              <div className="mt-3 text-sm text-gray-500 flex items-center gap-2">
                <FaCalendarAlt />
                Date: {v.date}
              </div>

            </div>

          ))}

        </div>

      </main>

    </div>

  );

}