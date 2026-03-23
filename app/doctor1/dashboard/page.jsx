"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/DoctorSidebar";
import {
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaHospital,
  FaGraduationCap
} from "react-icons/fa";
import { MdPending } from "react-icons/md";
import toast from "react-hot-toast";

export default function DoctorDashboard() {

  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  const [editMode, setEditMode] = useState(false);
  const [editDoctor, setEditDoctor] = useState({});
const [selectedApp, setSelectedApp] = useState(null); 
  const [prescriptionForm, setPrescriptionForm] = useState({
  doctor: "",
  medicine: "",
  dosage: "",
  frequency: "",
  duration: "",
  date: ""
});
const [filter,setFilter]=useState("All");

  const loadData = () => {

    const currentDoctor =
      JSON.parse(localStorage.getItem("doctorUser")) || {};

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const doctorAppointments = allAppointments.filter(
      (app) => app.doctor === currentDoctor?.name
    );

    setDoctor(currentDoctor);
    setAppointments(doctorAppointments);
  };

  useEffect(() => {

    loadData();

    const storedDoctor =
      JSON.parse(localStorage.getItem("doctorUser"));

    setEditDoctor(storedDoctor || {});

    window.addEventListener("storage", loadData);

    return () =>
      window.removeEventListener("storage", loadData);

  }, []);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setEditDoctor({
      ...editDoctor,
      [name]: value
    });
  };

  const handleSave = () => {

    localStorage.setItem(
      "doctorUser",
      JSON.stringify(editDoctor)
    );

    setDoctor(editDoctor);
    setEditMode(false);
  };

  const pending =
    appointments.filter(a => a.status === "Pending" || a.status==="Upcoming").length;

  const approved =
    appointments.filter(a => a.status === "Approved").length;

  const completed =
    appointments.filter(a => a.status === "Completed").length;

    useEffect(() => {

  const stats = {
    pending,
    approved,
    completed
  };

  localStorage.setItem(
    "doctorStats",
    JSON.stringify(stats)
  );

}, [appointments]);

    const filteredAppointments =
    filter === "All"
      ? appointments
      :filter==="Pending"
      ? appointments.filter(a=>a.status==="Pending" || a.status==="Upcoming")
      :appointments.filter(a=>a.status===filter);

    const approveAppointment = (app) => {
    setSelectedApp(app);
    setPrescriptionForm({
      doctor: doctor?.name || "",
      medicine: "",
      dosage: "",
      frequency: "",
      duration: "",
      date: new Date().toISOString().split("T")[0]
    });

  };

  /* SAVE PRESCRIPTION */

  const savePrescription = () => {

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.map((a) => {

      if (a.id === selectedApp.id) {
        return {
          ...a,
          status: "Approved",
          prescription: prescriptionForm
        };
      }

      return a;
    });

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );

    toast.success("Prescription Added");

    setSelectedApp(null);
    loadData();
  };

  const completeAppointment = (id) => {

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.map((a) => {

      if (a.id === id) {
        return { ...a, status: "Completed" };
      }

      return a;
    });

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );

    toast.success("Appointment Completed");

    loadData();
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* Doctor Profile Card */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 flex gap-6">

          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="w-28 h-28 rounded-full border"
          />

          <div className="w-full">

            <div className="flex justify-between items-center">

              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FaUserMd />
                {doctor?.name || "Doctor"}
              </h2>

              {!editMode ? (

                <button
                  onClick={() => setEditMode(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Edit
                </button>

              ) : (

                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Save
                </button>

              )}

            </div>

            {/* Specialization */}

            <p className="text-gray-600 mt-2">
              {editMode ? (
                <input
                  type="text"
                  name="specialization"
                  placeholder="Enter Specialization"
                  value={editDoctor?.specialization || ""}
                  onChange={handleChange}
                  className="border p-1 rounded"
                />
              ) : (
                doctor?.specialization || "Specialist Doctor"
              )}
            </p>

            {/* Hospital */}

            <p className="flex items-center gap-2 text-sm mt-2 text-gray-500">
              <FaHospital />

              {editMode ? (
                <input
                  type="text"
                  name="hospital"
                  placeholder="Enter Hospital Name"
                  value={editDoctor?.hospital || ""}
                  onChange={handleChange}
                  className="border p-1 rounded"
                />
              ) : (
                doctor?.hospital || "City Care Hospital"
              )}
            </p>

            {/* Qualification */}

            <p className="flex items-center gap-3 text-sm text-gray-500">
              <FaGraduationCap />

              {editMode ? (
                <input
                  type="text"
                  name="qualification"
                  placeholder="Enter Qualification"
                  value={editDoctor?.qualification || ""}
                  onChange={handleChange}
                  className="border p-2 rounded"
                />
              ) : (
                doctor?.qualification || "MBBS, MD"
              )}
            </p>

            {/* Experience */}

            <p className="flex items-center gap-2 text-sm text-gray-500">
              <FaClock />

              {editMode ? (
                <input
                  type="number"
                  name="experience"
                  placeholder="Enter Experience"
                  value={editDoctor?.experience || ""}
                  onChange={handleChange}
                  className="border p-1 rounded"
                />
              ) : (
                `Experience: ${doctor?.experience || "10"} Years`
              )}
            </p>

            {/* About */}

            <div className="mt-3">

              {editMode ? (
                <textarea
                  name="about"
                  placeholder="Enter About"
                  value={editDoctor?.about || ""}
                  onChange={handleChange}
                  className="border p-3 rounded w-full"
                />
              ) : (
                <p className="text-sm text-gray-600 max-w-xl">
                  {doctor?.about ||
                    "Experienced medical professional dedicated to providing quality healthcare services."}
                </p>
              )}

            </div>

          </div>

        </div>

        {/* Stats Cards */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <div 
           onClick={() => setFilter("All")}
          className="bg-blue-600 text-white p-6 rounded-xl shadow flex items-center gap-4">
            <FaCalendarAlt size={28}/>
            <div>
              <p>Total</p>
              <h2 className="text-2xl font-bold">
                {appointments.length}
              </h2>
            </div>
          </div>

          <div
          onClick={() => setFilter("Pending")}
          className="bg-yellow-500 text-white p-6 rounded-xl shadow flex items-center gap-4">
            <MdPending size={28}/>
            <div>
              <p>Pending</p>
              <h2 className="text-2xl font-bold">{pending}</h2>
            </div>
          </div>

          <div 
          onClick={() => setFilter("Approved")}
          className="bg-green-600 text-white p-6 rounded-xl shadow flex items-center gap-4">
            <FaClock size={28}/>
            <div>
              <p>Approved</p>
              <h2 className="text-2xl font-bold">{approved}</h2>
            </div>
          </div>

          <div 
          onClick={() => setFilter("Completed")}
          className="bg-purple-600 text-white p-6 rounded-xl shadow flex items-center gap-4">
            <FaCheckCircle size={28}/>
            <div>
              <p>Completed</p>
              <h2 className="text-2xl font-bold">{completed}</h2>
            </div>
          </div>

        </div>

        {/* Appointment List */}
<h2 className="text-xl font-bold mt-10 mb-4">
  Today's Patients
</h2>

{appointments.length === 0 ? (

  <p className="text-gray-500">
    No appointments yet.
  </p>

) : (

  <div className="grid md:grid-cols-2 gap-6">

    {filteredAppointments.map((app, i) => (

      <div
        key={i}
        className="bg-white p-5 rounded-xl shadow flex items-center justify-between"
      >

        {/* Patient Info */}

        <div className="flex items-center gap-4">

          <img
            src={`https://ui-avatars.com/api/?name=${app.patientName}`}
            className="w-14 h-14 rounded-full"
          />

          <div>

            <h3 className="font-semibold text-lg">
              {app.patientName}
            </h3>

            <p className="text-sm text-gray-500">
              Mobile: {app.mobile}
            </p>

            <p className="text-xs text-gray-400">
              Visit Date: {app.date}
            </p>

          </div>

        </div>

        {/* Status + Buttons */}

        <div className="text-right">

          <span
            className={`px-3 py-1 text-xs rounded-full ${
              app.status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : app.status === "Approved"
                ? "bg-blue-100 text-blue-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {app.status}
          </span>

          <div className="mt-2 flex gap-2 justify-end">

            {(app.status === "Pending" || app.status === "Upcoming") && (
              <button
                onClick={() => approveAppointment(app)}
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Approve
              </button>
            )}

            {app.status === "Approved" && (
              <button
                onClick={() => completeAppointment(app.id)}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm"
              >
                Complete
              </button>
            )}

          </div>

        </div>

      </div>

    ))}

  </div>

)}
</main>

      {/* -------- PRESCRIPTION MODAL (ADDED) -------- */}

       {selectedApp && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-lg w-[420px]">

            <h2 className="text-lg font-bold mb-3">
              Add Prescription
            </h2>

            <div className="space-y-3">

              <input
                placeholder="Doctor Name"
                value={prescriptionForm.doctor}
                onChange={(e) =>
    setPrescriptionForm({
      ...prescriptionForm,
      doctor: e.target.value
    })
  }
                className="border p-2 w-full rounded"
              />

              <input
                placeholder="Medicine"
                value={prescriptionForm.medicine}
                onChange={(e)=>setPrescriptionForm({...prescriptionForm,medicine:e.target.value})}
                className="border p-2 w-full rounded"
              />

              <input
                placeholder="Dosage"
                value={prescriptionForm.dosage}
                onChange={(e)=>setPrescriptionForm({...prescriptionForm,dosage:e.target.value})}
                className="border p-2 w-full rounded"
              />

              <input
                placeholder="Frequency"
                value={prescriptionForm.frequency}
                onChange={(e)=>setPrescriptionForm({...prescriptionForm,frequency:e.target.value})}
                className="border p-2 w-full rounded"
              />

              <input
                placeholder="Duration"
                value={prescriptionForm.duration}
                onChange={(e)=>setPrescriptionForm({...prescriptionForm,duration:e.target.value})}
                className="border p-2 w-full rounded"
              />

              <input
                type="date"
                value={prescriptionForm.date}
                onChange={(e)=>setPrescriptionForm({...prescriptionForm,date:e.target.value})}
                className="border p-2 w-full rounded"
              />

               
            </div>

            <button
              onClick={savePrescription}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save Prescription
            </button>

          </div>

        </div>

      )}

    </div>
 
 
    
  );
}