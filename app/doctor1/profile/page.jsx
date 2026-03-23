"use client";

import { useEffect, useState } from "react";
import DoctorSidebar from "@/components/DoctorSidebar";

export default function Profile() {

  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("doctor"));
    setDoctor(data);
  }, []);

  return (
    <div className="flex">

      <DoctorSidebar />

      <div className="p-10 w-full">

        <h1 className="text-2xl font-bold mb-5">
          Doctor Profile
        </h1>

        <div className="bg-white shadow p-6 rounded w-96">

          <p><b>Name:</b> {doctor?.name}</p>
          <p><b>Email:</b> {doctor?.email}</p>
          <p><b>Phone:</b> {doctor?.phone}</p>
          <p><b>Specialization:</b> {doctor?.specialization}</p>

        </div>

      </div>

    </div>
  );
}