"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");

    if (!user) {
      router.replace("/login"); // 🔥 use replace not push
    } else {
      setAuthorized(true);
    }
  }, []);

  if (!authorized) return null; // Prevent flashing loop

  return children;
}