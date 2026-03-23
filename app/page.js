"use client";

import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaUserMd, FaUser } from "react-icons/fa";
import { IoClose } from "react-icons/io5";


export default function Home() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const doctors = localStorage.getItem("users");

    if (!doctors) {
      const dummyDoctors = [
        {
          id: 1,
          name: "Dr Sharma",
          password: "1234",
          specialization: "Cardiologist",
        },
        {
          id: 2,
          name: "Dr Patil",
          password: "1234",
          specialization: "Dermatologist",
        },
        {
          id: 3,
          name: "Dr Mehta",
          password: "1234",
          specialization: "Neurologist",
        },
      ];

      localStorage.setItem("users", JSON.stringify(dummyDoctors));
      console.log("Dummy doctors added");
    }
  }, []);

  return (
   
    <div className="min-h-screen flex flex-col">

      {/* HERO SECTION */}
      <section
        className="relative h-[85vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/60"></div>

        <div className="relative text-center text-white px-6 max-w-2xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Welcome to CareConnect+
          </h1>

          <p className="text-lg mb-8 text-gray-200">
            Smart Healthcare Appointment System for Patients & Doctors.
            Book appointments, manage slots, and simplify healthcare digitally.
          </p>

          <button
            
            onClick={() => {setShowModal(true)
    //localStorage.removeItem("currentUser"); // clear previous login
    //
    //router.push("/login/doctor"); // always go to doctor login
  }}
            className="bg-blue-600 px-8 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition text-lg"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-6 md:px-20 bg-gray-100">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
              alt="Hospital"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-700">
              About CareConnect+
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              CareConnect+ is a modern healthcare management system
              designed to simplify doctor appointment booking and
              hospital workflow management.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              We aim to provide seamless digital healthcare
              experiences that improve efficiency, transparency,
              and patient satisfaction.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="font-semibold text-lg mb-2 text-blue-600">
                  Our Mission
                </h3>
                <p className="text-gray-500 text-sm">
                  Deliver quality healthcare solutions through
                  digital innovation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="font-semibold text-lg mb-2 text-blue-600">
                  Our Vision
                </h3>
                <p className="text-gray-500 text-sm">
                  Build a smarter, patient-friendly healthcare ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGIN MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-96 p-8 rounded-2xl shadow-2xl relative">

            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl"
              onClick={() => setShowModal(false)}
            >
              <IoClose />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
              Choose Login Role
            </h2>

            <div className="space-y-4">

              <button
                onClick={() => router.push("/login/doctor")}
                className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                <FaUserMd /> Doctor Login
              </button>

              <button
                onClick={() => router.push("/login/patient")}
                className="w-full flex items-center justify-center gap-3 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              >
                <FaUser /> Patient Login
              </button>

            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-blue-900 text-white text-center py-6 mt-auto">
        © {new Date().getFullYear()} CareConnect+. All rights reserved.
      </footer>

    </div>
   
  );
}