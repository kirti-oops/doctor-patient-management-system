"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function RecordsPage() {
  const [appointments, setAppointments] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  //  Load Data
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) return;

    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const userAppointments = allAppointments.filter(
      (app) => app.userId === user.id
    );

    setAppointments(userAppointments);
    setFilteredData(userAppointments);
  }, []);

  //  Search & Filter
  useEffect(() => {
    let data = [...appointments];

    if (search) {
      data = data.filter((item) =>
        item.doctor.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      data = data.filter((item) => item.status === statusFilter);
    }

    setFilteredData(data);
  }, [search, statusFilter, appointments]);

  //  Delete Record
  const handleDelete = (id) => {
    const allAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = allAppointments.filter((app) => app.id !== id);

    localStorage.setItem("appointments", JSON.stringify(updated));

    const user = JSON.parse(localStorage.getItem("currentUser"));
    const userAppointments = updated.filter(
      (app) => app.userId === user.id
    );

    setAppointments(userAppointments);

    toast.success("Record Deleted");
  };

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <Sidebar />

        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6">
            Appointment Records
          </h1>

          {/*  Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by doctor..."
              className="p-2 border rounded-lg"
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="p-2 border rounded-lg"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Completed</option>
            </select>
          </div>

          {/*  Table */}
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="min-w-full text-left">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3">Doctor</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-4 text-center">
                      No Records Found
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="p-3">{item.doctor}</td>
                      <td className="p-3">{item.date}</td>
                      <td className="p-3">{item.time}</td>
                      <td className="p-3">
                        <span
                          className={`px-3 py-1 text-xs rounded-full ${
                            item.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : item.status === "Approved"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}