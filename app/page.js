"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* HERO SECTION */}
      <section
        className="relative h-[80vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to CareConnect+
          </h1>
          <p className="text-lg mb-6">
            Your Health, Our Priority
          </p>

          <Link
            href="/login"
            className="bg-blue-600 px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 px-6 md:px-20 bg-gray-100">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
              alt="Hospital"
              className="rounded-2xl shadow-xl"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-700">
              About CareConnect+
            </h2>

            <p className="text-gray-600 mb-4">
              CareConnect is a modern healthcare management system
              designed to simplify appointment booking, patient
              records, and hospital management processes.
            </p>

            <p className="text-gray-600 mb-6">
              Our goal is to provide seamless healthcare
              experiences through technology, ensuring efficiency,
              transparency, and patient satisfaction.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">
                  Our Mission
                </h3>
                <p className="text-gray-500 text-sm">
                  Deliver quality healthcare solutions through
                  digital innovation.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">
                  Our Vision
                </h3>
                <p className="text-gray-500 text-sm">
                  Build a smarter, patient-friendly healthcare
                  ecosystem.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-900 text-white text-center py-6">
        © {new Date().getFullYear()} CareConnect+. All rights reserved.
      </footer>

    </div>
  );
}