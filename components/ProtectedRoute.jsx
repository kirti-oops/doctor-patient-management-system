"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children, role }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(null);

  useEffect(() => {
    const doctor = localStorage.getItem("doctorUser");
const patient = localStorage.getItem("patientUser");
  if (role === "patient" && !patient) {
      router.replace("/");
    }

    if (role === "doctor" && !doctor) {
      router.replace("/");
    }

    

    setAuthorized(true);
  }, [role, router]);

  if (!authorized) return null; // Prevent flashing loop

  return children;
}