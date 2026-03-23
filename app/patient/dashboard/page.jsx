"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FaBell } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { 
  FaStar, 
  FaClock, 
  FaUserMd, 
  FaBriefcaseMedical 
} from "react-icons/fa";
import { MdEventAvailable } from "react-icons/md";

export default function Dashboard() {

  const [search, setSearch] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const router = useRouter();

  const [appointments, setAppointments] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [doctorSlots, setDoctorSlots] = useState([]);

  // LOAD DATA

  useEffect(() => {

    const loadAppointments = () => {

      const user = JSON.parse(localStorage.getItem("User"));

      if (!user) return;

      setCurrentUser(user);

      const allAppointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

      const userAppointments = allAppointments.filter(
        (app) => app.userId === user.id
      );

      setAppointments(userAppointments);
    };

    const loadDoctorSlots = () => {

      const storedSlots =
        JSON.parse(localStorage.getItem("doctorSlots")) || [];

      setDoctorSlots(storedSlots);

    };

    loadAppointments();
    loadDoctorSlots();

    window.addEventListener("storage", loadAppointments);
    window.addEventListener("storage", loadDoctorSlots);

    return () => {
      window.removeEventListener("storage", loadAppointments);
      window.removeEventListener("storage", loadDoctorSlots);
    };

  }, []);

  // REAL TIME DOCTOR AVAILABILITY

  const getDoctorAvailability = (doctorId,doctorName) => {

    const doctor = doctorSlots.find(
      (d) => Number(d.doctorId) === Number(doctorId) || d.doctorName===doctorName
    );

    if (!doctor || !doctor.slots || doctor.slots.length === 0)
    return "Busy";

    const hasSlot = doctor.slots.some(
      (slot) => slot.booked < doctor.maxPatients
    );

    return hasSlot ? "Available" : "Busy";
  };

  // UPDATE STATUS

  const updateStatus = (id, newStatus) => {

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.map((app) =>
      app.id === id ? { ...app, status: newStatus } : app
    );

    localStorage.setItem("appointments", JSON.stringify(updated));

    const userAppointments = updated.filter(
      (app) => app.userId === currentUser.id
    );

    setAppointments(userAppointments);

    toast.success("Status Updated");

  };

  // DELETE APPOINTMENT

  const handleDelete = (id) => {

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.filter(
      (app) => app.id !== id
    );

    localStorage.setItem("appointments", JSON.stringify(updated));

    setAppointments(
      updated.filter((app) => app.userId === currentUser.id)
    );

    toast.success("Appointment Deleted");

  };

//Doctor Data
  const doctors = [
    {
      id: 1,
      name: "Dr. Amit Sharma",
      specialty: "Cardiologist",
      rating: 4.8,
      timing: "9AM - 1PM",
      available: "Available",
      experience: "12 Years",
      about: "Heart surgery and cardiac care specialist.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
     {
      id: 2,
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
      id: 3,
      name: "Dr. Priya Mehta",
      specialty: "Dermatologist",
      rating: 4.6,
      timing: "10AM - 4PM",
      available: "Available",
      experience: "9 Years",
      about: "Laser and advanced skin treatment expert.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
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

      <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

        <Sidebar />

        <main className="flex-1 p-8">

          {/* TOP BAR */}

          <div className="flex justify-between items-center mb-6">

            <h1 className="text-3xl font-bold">
              Welcome, {currentUser?.name || "User" }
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

          {/* STATUS CARDS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">

            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Total</h3>
              <p className="text-2xl font-bold">
                {appointments.length}
              </p>
            </div>

            <div className="bg-yellow-500 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Pending</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Pending").length}
              </p>
            </div>

            <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Approved</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Approved").length}
              </p>
            </div>

            <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg">
              <h3 className="text-sm">Completed</h3>
              <p className="text-2xl font-bold">
                {appointments.filter(a => a.status === "Completed").length}
              </p>
            </div>

          </div>

          {/* DOCTOR CARDS */}

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">

            {filteredDoctors.map((doc) => {

              const availability = getDoctorAvailability(doc.id,doc.name);

              return (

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

                  <p className="flex items-center justify-center gap-2 text-sm mt-2 text-yellow-500">
                    <FaStar /> {doc.rating}
                  </p>

                  <p className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <FaClock /> {doc.timing}
                  </p>

                  <p className="flex items-center justify-center gap-2 text-sm text-blue-600">
                    <FaBriefcaseMedical /> {doc.experience}
                  </p>

                  <div className="flex justify-center mt-2">

                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-2 ${
                        availability === "Available"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >

                      <MdEventAvailable />

                      {availability}

                    </span>

                  </div>

                  <div className="mt-4 flex gap-2">

                    <button
                      onClick={() => setSelectedDoctor(doc)}
                      className="w-1/2 bg-gray-600 text-white py-2 rounded-lg"
                    >
                      Details
                    </button>

                    <button
                      disabled={availability === "Busy"}
                      onClick={() =>
                        router.push(
                          `/patient/appointments?doctor=${doc.name}&doctorId=${doc.id}`
                        )
                      }
                      className={`w-1/2 py-2 rounded-lg text-white ${
                        availability === "Busy"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      Book
                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        </main>

      </div>

    </ProtectedRoute>

  );

}