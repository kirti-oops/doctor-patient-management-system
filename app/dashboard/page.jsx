"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FaBell, FaStar, FaClock, FaBriefcaseMedical } from "react-icons/fa";
import { MdEventAvailable } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("Upcoming");

  const router = useRouter();

  // Load Appointments
  useEffect(() => {
    const loadAppointments = () => {
      const user = JSON.parse(localStorage.getItem("currentUser"));
      if (!user) return;

      setCurrentUser(user);

      const allAppointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

      const userAppointments = allAppointments.filter(
        (app) => app.userId === user.id
      );

      setAppointments(userAppointments);
    };

    loadAppointments();
    window.addEventListener("storage", loadAppointments);

    return () =>
      window.removeEventListener("storage", loadAppointments);
  }, []);

  // Update Status (Mark Completed)
  const updateStatus = (id, newStatus) => {
    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.map((app) =>
      app.id === id ? { ...app, status: newStatus } : app
    );

    localStorage.setItem("appointments", JSON.stringify(updated));

    setAppointments(
      updated.filter((app) => app.userId === currentUser.id)
    );

    toast.success("Status Updated");
  };

  // Cancel Appointment (instead of delete)
  const handleCancel = (id) => {
    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.map((app) =>
      app.id === id ? { ...app, status: "Cancelled" } : app
    );

    localStorage.setItem("appointments", JSON.stringify(updated));

    setAppointments(
      updated.filter((app) => app.userId === currentUser.id)
    );

    toast.success("Appointment Cancelled");
  };

  const filteredAppointments = appointments.filter(
    (app) => app.status === activeTab
  );

  const doctors = [
    {
      id: 1,
      name: "Dr. Amit Sharma",
      specialty: "Cardiologist",
      rating: 4.8,
      timing: "9AM - 1PM",
      available: "Available",
      experience: "12 Years",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Dr. Priya Mehta",
      specialty: "Dermatologist",
      rating: 4.6,
      timing: "10AM - 4PM",
      available: "Available",
      experience: "9 Years",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
   {
      id: 3,
      name: "Dr. Rahul Verma",
      specialty: "Neurologist",
      rating: 4.9,
      timing: "11AM - 3PM",
      available: "Busy",
      experience: "15 Years",
      about: "Brain and nervous system specialist.",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 4,
      name: "Dr. Sneha Kapoor",
      specialty: "Pediatrician",
      rating: 4.7,
      timing: "8AM - 12PM",
      available: "Available",
      experience: "10 Years",
      about: "Child healthcare specialist.",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 5,
      name: "Dr. Arjun Patel",
      specialty: "Orthopedic",
      rating: 4.5,
      timing: "2PM - 6PM",
      available: "Available",
      experience: "11 Years",
      about: "Bone and joint specialist.",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
    },
    {
      id: 6,
      name: "Dr. Neha Singh",
      specialty: "Gynecologist",
      rating: 4.8,
      timing: "9AM - 2PM",
      available: "Busy",
      experience: "14 Years",
      about: "Women’s health expert.",
      image: "https://randomuser.me/api/portraits/women/50.jpg",
    },
    {
      id: 7,
      name: "Dr. Karan Malhotra",
      specialty: "ENT Specialist",
      rating: 4.4,
      timing: "10AM - 3PM",
      available: "Available",
      experience: "8 Years",
      about: "Ear, Nose and Throat specialist.",
      image: "https://randomuser.me/api/portraits/men/60.jpg",
    },
    {
      id: 8,
      name: "Dr. Pooja Desai",
      specialty: "Dentist",
      rating: 4.6,
      timing: "11AM - 5PM",
      available: "Available",
      experience: "7 Years",
      about: "Cosmetic dental surgeon.",
      image: "https://randomuser.me/api/portraits/women/70.jpg",
    },
    {
      id: 9,
      name: "Dr. Rohit Gupta",
      specialty: "Psychiatrist",
      rating: 4.9,
      timing: "1PM - 6PM",
      available: "Busy",
      experience: "16 Years",
      about: "Mental health professional.",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 10,
      name: "Dr. Anjali Rao",
      specialty: "Ophthalmologist",
      rating: 4.7,
      timing: "9AM - 1PM",
      available: "Available",
      experience: "13 Years",
      about: "Eye specialist.",
      image: "https://randomuser.me/api/portraits/women/80.jpg",
    },
    {
      id: 11,
      name: "Dr. Vikram Joshi",
      specialty: "Urologist",
      rating: 4.5,
      timing: "2PM - 7PM",
      available: "Available",
      experience: "10 Years",
      about: "Kidney specialist.",
      image: "https://randomuser.me/api/portraits/men/85.jpg",
    },
    {
      id: 12,
      name: "Dr. Meera Kulkarni",
      specialty: "Oncologist",
      rating: 4.9,
      timing: "10AM - 4PM",
      available: "Busy",
      experience: "18 Years",
      about: "Cancer treatment expert.",
      image: "https://randomuser.me/api/portraits/women/90.jpg",
    },
    {
      id: 13,
      name: "Dr. Sameer Khan",
      specialty: "Pulmonologist",
      rating: 4.6,
      timing: "8AM - 12PM",
      available: "Available",
      experience: "12 Years",
      about: "Lung specialist.",
      image: "https://randomuser.me/api/portraits/men/95.jpg",
    },
    {
      id: 14,
      name: "Dr. Kavita Iyer",
      specialty: "Radiologist",
      rating: 4.3,
      timing: "9AM - 3PM",
      available: "Available",
      experience: "9 Years",
      about: "Imaging and diagnostics expert.",
      image: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    {
      id: 15,
      name: "Dr. Manish Tiwari",
      specialty: "General Physician",
      rating: 4.8,
      timing: "8AM - 2PM",
      available: "Available",
      experience: "20 Years",
      about: "Family healthcare expert.",
      image: "https://randomuser.me/api/portraits/men/28.jpg",
    },
  ];


  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <main className="flex-1 p-8">

          {/* Top Bar */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">
              Welcome, {currentUser?.name || "User"}
            </h1>

            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search doctors..."
                className="p-2 border rounded-lg"
                onChange={(e) => setSearch(e.target.value)}
              />
              <FaBell className="text-xl cursor-pointer" />
            </div>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Upcoming</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Upcoming").length}
              </p>
            </div>

            <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Completed</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Completed").length}
              </p>
            </div>

            <div className="bg-red-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Cancelled</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Cancelled").length}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            {["Upcoming", "Completed", "Cancelled"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  activeTab === tab
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 shadow"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Appointment List */}
          <div className="bg-white p-6 rounded-xl shadow mb-8">
            {filteredAppointments.length === 0 ? (
              <p className="text-gray-500 text-center">
                No {activeTab} appointments
              </p>
            ) : (
              filteredAppointments.map((app) => (
                <div
                  key={app.id}
                  className="border-b py-4 flex justify-between items-center"
                >
                  <div>
                    <p><strong>Doctor:</strong> {app.doctor}</p>
                    <p><strong>Date:</strong> {app.date}</p>
                    <p><strong>Time:</strong> {app.time}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className={`px-4 py-1 text-xs font-semibold rounded-full ${
                        app.status === "Upcoming"
                          ? "bg-blue-100 text-blue-700"
                          : app.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {app.status}
                    </span>

                    {app.status === "Upcoming" && (
                      <>
                        <button
                          onClick={() => updateStatus(app.id, "Completed")}
                          className="bg-green-500 text-white px-3 py-1 rounded text-xs"
                        >
                          Complete
                        </button>

                        <button
                          onClick={() => handleCancel(app.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Doctor Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />

                <h2 className="text-xl font-bold text-center">
                  {doc.name}
                </h2>

                <p className="text-gray-500 text-center">
                  {doc.specialty}
                </p>

                <p className="flex justify-center gap-2 text-yellow-500 text-sm mt-2">
                  <FaStar /> {doc.rating}
                </p>

                <p className="flex justify-center gap-2 text-gray-600 text-sm">
                  <FaClock /> {doc.timing}
                </p>

                <p className="flex justify-center gap-2 text-blue-600 text-sm">
                  <FaBriefcaseMedical /> {doc.experience}
                </p>

                <div className="flex justify-center mt-2">
                  <span   className={` inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full ${
    doc.available === "Available"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
                    <MdEventAvailable />
                    {doc.available}
                  </span>
                </div>

              <div className="mt-4 flex gap-2">
              <button
  onClick={() => router.push(`/doctor/${doc.id}`)}
  className="w-1/2 bg-gray-600 text-white py-2 rounded-lg"
>
  Details
</button>
                 <button
    onClick={() =>
      router.push(`/appointments?doctor=${doc.name}`)
    }
    className="w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Book
  </button>
                </div>
              </div>
            ))}
          </div>
{selectedDoctor && (
  <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
    <div className="bg-white p-8 rounded-2xl w-96 shadow-2xl relative">

      <img
        src={selectedDoctor.image}
        alt={selectedDoctor.name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />

      <h2 className="text-2xl font-bold text-center">
        {selectedDoctor.name}
      </h2>

      <p className="text-center text-gray-500">
        {selectedDoctor.specialty}
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <p><strong>Experience:</strong> {selectedDoctor.experience}</p>
        <p><strong>Timing:</strong> {selectedDoctor.timing}</p>
        <p><strong>Availability:</strong> {selectedDoctor.available}</p>
        <p><strong>Rating:</strong> ⭐ {selectedDoctor.rating}</p>
      
       <div className="mt-3 p-3 bg-gray-100 rounded-lg">
    <p className="font-semibold text-gray-700 mb-1">Cardiologists are medical specialists diagnosing and treating heart/blood vessel diseases (e.g., heart attacks, arrhythmia, hypertension) using medications, lifestyle adjustments, and non-surgical procedures like angiograms. </p>
    <p className="text-gray-600 text-sm">
      {selectedDoctor.about}
    </p>
  </div>
      </div>

      <button
        onClick={() => setSelectedDoctor(null)}
        className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
      >
        Close
      </button>
    </div>
  </div>
)}
        </main>
      </div>
    </ProtectedRoute>
  );
}