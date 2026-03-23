"use client";

import { useState } from "react";
import Sidebar from "@/components/DoctorSidebar";
import toast from "react-hot-toast";
import {
  FaFileUpload,
  FaUser,
  FaFlask,
  FaNotesMedical,
  FaCalendarAlt,
  FaFilePdf
} from "react-icons/fa";

export default function DoctorReports() {

  const [form,setForm] = useState({
    patientName:"",
    test:"",
    result:"",
    date:"",
    file:null
  });

  const [preview,setPreview] = useState(null);

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleFile = (e)=>{

    const file = e.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onloadend = ()=>{
      setForm({
        ...form,
        file:reader.result
      });

      setPreview(reader.result);
    };

    reader.readAsDataURL(file);

  };

  const saveReport = ()=>{

    if(!form.patientName || !form.test){
      toast.error("Fill all fields");
      return;
    }

    const reports =
      JSON.parse(localStorage.getItem("reports")) || [];

    const doctor =
      JSON.parse(localStorage.getItem("doctorUser"));

    const newReport = {
      ...form,
      doctor:doctor?.name,
      id:Date.now()
    };

    const updated = [...reports,newReport];

    localStorage.setItem(
      "reports",
      JSON.stringify(updated)
    );

    toast.success("Report Uploaded Successfully");

    setForm({
      patientName:"",
      test:"",
      result:"",
      date:"",
      file:null
    });

    setPreview(null);

  };

  return(

    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

      <Sidebar/>

      <main className="flex-1 p-8">

        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-blue-700">
            <FaFileUpload/>
            Upload Patient Report
          </h2>

          {/* Patient Name */}

          <div className="mb-4">

            <label className="text-sm flex items-center gap-2 mb-1">
              <FaUser/> Patient Name
            </label>

            <input
              name="patientName"
              value={form.patientName}
              onChange={handleChange}
              placeholder="Enter Patient Name"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-300"
            />

          </div>

          {/* Test Name */}

          <div className="mb-4">

            <label className="text-sm flex items-center gap-2 mb-1">
              <FaFlask/> Test Name
            </label>

            <input
              name="test"
              value={form.test}
              onChange={handleChange}
              placeholder="Blood Test / X-Ray"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-300"
            />

          </div>

          {/* Result */}

          <div className="mb-4">

            <label className="text-sm flex items-center gap-2 mb-1">
              <FaNotesMedical/> Result
            </label>

            <input
              name="result"
              value={form.result}
              onChange={handleChange}
              placeholder="Enter Result"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-300"
            />

          </div>

          {/* Date */}

          <div className="mb-4">

            <label className="text-sm flex items-center gap-2 mb-1">
              <FaCalendarAlt/> Date
            </label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-300"
            />

          </div>

          {/* File Upload */}

          <div className="mb-5">

            <label className="text-sm flex items-center gap-2 mb-2">
              <FaFilePdf/> Upload Report
            </label>

            <input
              type="file"
              onChange={handleFile}
              className="w-full border p-2 rounded-lg"
            />

          </div>

          {/* File Preview */}

          {preview && (

            <div className="mb-5 border p-3 rounded-lg bg-gray-50">

              <p className="text-sm mb-2 font-medium">
                File Preview
              </p>

              <img
                src={preview}
                className="max-h-40 rounded"
              />

            </div>

          )}

          {/* Upload Button */}

          <button
            onClick={saveReport}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <FaFileUpload/>
            Upload Report
          </button>

        </div>

      </main>

    </div>

  );

}