"use client";

import { useParams, useRouter } from "next/navigation";
import {
  FaStar,
  FaHospital,
  FaUserMd,
  FaLanguage,
  FaClock,
  FaUsers,
} from "react-icons/fa";
import { MdVerified } from "react-icons/md";

export default function DoctorDetails() {
  const { id } = useParams();
  const router = useRouter();

  const doctors = [
    {
      id: 1,
      name: "Dr. Amit Sharma",
      specialty: "Cardiologist",
      qualification: "MBBS, MD (Cardiology)",
      hospital: "City Heart Hospital, Pune",
      experience: "12 Years",
      patientsTreated: "5000+",
      languages: "English, Hindi, Marathi",
      timing: "9AM - 1PM",
      rating: 4.8,
      available: "Available",
      about:
        "Dr. Amit Sharma specializes in advanced cardiac surgeries, angioplasty, and preventive heart care with over 12 years of experience.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },

     {
      id: 2,
      name: "Dr. Priya Mehta",
      specialty: "Dermatologist",
      qualification: "MBBS, MD (Dermatology)",
      hospital: "Skin Care Clinic, Mumbai",
      experience: "9 Years",
      patientsTreated: "3000+",
      languages: "English, Hindi",
      timing: "10AM - 4PM",
      rating: 4.6,
      about: "Specialist in laser treatment and advanced skin therapies.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Dr. Rahul Verma",
      specialty: "Neurologist",
      qualification: "MBBS, DM (Neurology)",
      hospital: "Brain & Neuro Center",
      experience: "15 Years",
      patientsTreated: "7000+",
      languages: "English, Hindi",
      timing: "11AM - 3PM",
      rating: 4.9,
      about: "Specializes in brain and nervous system disorders.",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 4,
      name: "Dr. Sneha Kapoor",
      specialty: "Pediatrician",
      qualification: "MBBS, MD (Pediatrics)",
      hospital: "Child Care Hospital",
      experience: "10 Years",
      patientsTreated: "4000+",
      languages: "English, Hindi",
      timing: "8AM - 12PM",
      rating: 4.7,
      about: "Child healthcare and vaccination specialist.",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 5,
      name: "Dr. Arjun Patel",
      specialty: "Orthopedic",
      qualification: "MBBS, MS (Orthopedics)",
      hospital: "Bone & Joint Clinic",
      experience: "11 Years",
      patientsTreated: "4500+",
      languages: "English, Gujarati, Hindi",
      timing: "2PM - 6PM",
      rating: 4.5,
      about: "Expert in joint replacement and bone injuries.",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
    },
    {
      id: 6,
      name: "Dr. Neha Singh",
      specialty: "Gynecologist",
      qualification: "MBBS, MS (Gynecology)",
      hospital: "Women Care Hospital",
      experience: "14 Years",
      patientsTreated: "6000+",
      languages: "English, Hindi",
      timing: "9AM - 2PM",
      rating: 4.8,
      about: "Specialist in women’s reproductive health.",
      image: "https://randomuser.me/api/portraits/women/50.jpg",
    },
    {
      id: 7,
      name: "Dr. Karan Malhotra",
      specialty: "ENT Specialist",
      qualification: "MBBS, MS (ENT)",
      hospital: "ENT Care Center",
      experience: "8 Years",
      patientsTreated: "2500+",
      languages: "English, Hindi",
      timing: "10AM - 3PM",
      rating: 4.4,
      about: "Treats ear, nose, and throat disorders.",
      image: "https://randomuser.me/api/portraits/men/60.jpg",
    },
    {
      id: 8,
      name: "Dr. Pooja Desai",
      specialty: "Dentist",
      qualification: "BDS, MDS",
      hospital: "Smile Dental Clinic",
      experience: "7 Years",
      patientsTreated: "3200+",
      languages: "English, Hindi, Marathi",
      timing: "11AM - 5PM",
      rating: 4.6,
      about: "Cosmetic dental and root canal expert.",
      image: "https://randomuser.me/api/portraits/women/70.jpg",
    },
    {
      id: 9,
      name: "Dr. Rohit Gupta",
      specialty: "Psychiatrist",
      qualification: "MBBS, MD (Psychiatry)",
      hospital: "Mental Health Center",
      experience: "16 Years",
      patientsTreated: "8000+",
      languages: "English, Hindi",
      timing: "1PM - 6PM",
      rating: 4.9,
      about: "Mental health and stress management expert.",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 10,
      name: "Dr. Anjali Rao",
      specialty: "Ophthalmologist",
      qualification: "MBBS, MS (Ophthalmology)",
      hospital: "Vision Care Hospital",
      experience: "13 Years",
      patientsTreated: "5500+",
      languages: "English, Hindi",
      timing: "9AM - 1PM",
      rating: 4.7,
      about: "Eye specialist and LASIK surgeon.",
      image: "https://randomuser.me/api/portraits/women/80.jpg",
    },
    {
      id: 11,
      name: "Dr. Vikram Joshi",
      specialty: "Urologist",
      qualification: "MBBS, MS (Urology)",
      hospital: "Kidney Care Center",
      experience: "10 Years",
      patientsTreated: "4000+",
      languages: "English, Hindi",
      timing: "2PM - 7PM",
      rating: 4.5,
      about: "Expert in kidney and urinary treatments.",
      image: "https://randomuser.me/api/portraits/men/85.jpg",
    },
    {
      id: 12,
      name: "Dr. Meera Kulkarni",
      specialty: "Oncologist",
      qualification: "MBBS, DM (Oncology)",
      hospital: "Cancer Care Institute",
      experience: "18 Years",
      patientsTreated: "9000+",
      languages: "English, Hindi, Marathi",
      timing: "10AM - 4PM",
      rating: 4.9,
      about: "Cancer treatment and chemotherapy expert.",
      image: "https://randomuser.me/api/portraits/women/90.jpg",
    },
    {
      id: 13,
      name: "Dr. Sameer Khan",
      specialty: "Pulmonologist",
      qualification: "MBBS, MD (Pulmonology)",
      hospital: "Lung Care Hospital",
      experience: "12 Years",
      patientsTreated: "5000+",
      languages: "English, Hindi",
      timing: "8AM - 12PM",
      rating: 4.6,
      about: "Specialist in lung diseases and asthma treatment.",
      image: "https://randomuser.me/api/portraits/men/95.jpg",
    },
    {
      id: 14,
      name: "Dr. Kavita Iyer",
      specialty: "Radiologist",
      qualification: "MBBS, MD (Radiology)",
      hospital: "Imaging Center",
      experience: "9 Years",
      patientsTreated: "3000+",
      languages: "English, Hindi",
      timing: "9AM - 3PM",
      rating: 4.3,
      about: "Expert in MRI, CT Scan and diagnostic imaging.",
      image: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    {
      id: 15,
      name: "Dr. Manish Tiwari",
      specialty: "General Physician",
      qualification: "MBBS",
      hospital: "Family Health Clinic",
      experience: "20 Years",
      patientsTreated: "10000+",
      languages: "English, Hindi",
      timing: "8AM - 2PM",
      rating: 4.8,
      about: "Family doctor with 20 years of experience.",
      image: "https://randomuser.me/api/portraits/men/28.jpg",
    },
  
  ];

  const doctor = doctors.find((doc) => doc.id === Number(id));

  if (!doctor) {
    return <div className="p-10 text-center">Doctor not found</div>;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-100 via-white to-purple-100 p-8">

      {/*  Background Blur Effects */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-300 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full opacity-30 blur-3xl"></div>

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-6 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        ← Back
      </button>

    {/*<div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-10">
 /*}{/* Glass Card */}
      <div className="relative z-10 max-w-5xl mx-auto backdrop-blur-lg bg-white/70 border border-white/40 rounded-3xl shadow-2xl p-10">

      
        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-10 items-center">

          {/* Doctor Image */}
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-56 h-56 rounded-2xl object-cover shadow-lg"
          />

          {/* Basic Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold flex items-center gap-2">
              {doctor.name}
              <MdVerified className="text-blue-600" />
            </h1>

            <p className="text-gray-500 text-lg mt-2">
              {doctor.specialty}
            </p>

            <div className="flex items-center gap-2 text-yellow-500 mt-3">
              <FaStar />
              <span className="font-semibold">{doctor.rating}</span>
            </div>

            <span
              className={`inline-block mt-4 px-4 py-1 rounded-full text-sm font-medium ${
                doctor.available === "Available"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {doctor.available}
            </span>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid md:grid-cols-2 gap-6 mt-10 text-sm">

          <div className="flex items-center gap-3">
            <FaUserMd className="text-blue-600 text-lg" />
            <p><strong>Qualification:</strong> {doctor.qualification}</p>
          </div>

          <div className="flex items-center gap-3">
            <FaHospital className="text-purple-600 text-lg" />
            <p><strong>Hospital:</strong> {doctor.hospital}</p>
          </div>

          <div className="flex items-center gap-3">
            <FaUsers className="text-green-600 text-lg" />
            <p><strong>Patients Treated:</strong> {doctor.patientsTreated}</p>
          </div>

          <div className="flex items-center gap-3">
            <FaLanguage className="text-orange-600 text-lg" />
            <p><strong>Languages:</strong> {doctor.languages}</p>
          </div>

          <div className="flex items-center gap-3">
            <FaClock className="text-red-600 text-lg" />
            <p><strong>Timing:</strong> {doctor.timing}</p>
          </div>

          <div className="flex items-center gap-3">
            <FaUserMd className="text-indigo-600 text-lg" />
            <p><strong>Experience:</strong> {doctor.experience}</p>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-10 p-6 bg-gray-50 rounded-xl shadow-inner">
          <h3 className="text-lg font-semibold mb-3">
            About Doctor
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {doctor.about}
          </p>
        </div>

        {/* Book Appointment Button */}
        <div className="mt-10 text-center">
          <button
            onClick={() =>
              router.push(`/appointments?doctor=${doctor.name}`)
            }
            className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition shadow-lg"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}