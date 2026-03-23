"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import {
  FaUser,
  FaFileMedical,
  FaFlask,
  FaFileUpload,
  FaHeartbeat,
  FaPhoneAlt,
  FaPlus,
  FaUserMd,
  FaDownload,
  FaTrash,
  FaFilePdf,
  FaImage,FaCalendarAlt,
  FaUpload,FaTemperatureHigh,FaExclamationCircle,
} from "react-icons/fa";
import toast from "react-hot-toast";
import {jsPDF} from "jspdf";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [edit,setEdit] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("patientUser"));
    if (currentUser) setUser(currentUser);
  }, []);

  if (!user) return null;

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      const updatedUser = {
        ...user,
        profileImage: reader.result
      };

      setUser(updatedUser);

      localStorage.setItem("patientUser", JSON.stringify(updatedUser));

    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id === user.id ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("patientUser", JSON.stringify(user));

    toast.success("Profile Updated");

    setEdit(false);
  };

 
    return (
    <ProtectedRoute role="patient">
      <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">

        <Sidebar />

        <div className="flex-1 p-8">

          {/* HEADER */}

<div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg mb-6">

  {/* Title */}
  <h2 className="text-2xl font-bold text-blue-700 mb-6">
    Patient Profile
  </h2>

  <div className="flex justify-between items-center">

    {/* LEFT SIDE */}
    <div className="flex items-center gap-6">

      {/* Profile Image */}
      <div className="relative">

        <img
          src={user.profileImage || "https://i.pravatar.cc/100"}
          alt="profile"
          className="w-20 h-20 rounded-full object-cover border-2 border-blue-400"
        />

        {edit && (
          <input
            type="file"
            onChange={handlePhoto}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        )}

      </div>

      {/* Details */}
      <div className="space-y-1">

        {edit ? (
          <input
            type="text"
            name="name"
            value={user.name || ""}
            onChange={handleChange}
            placeholder="Enter Name"
            className="p-2 border rounded-lg"
          />
        ) : (
          <h3 className="text-xl font-semibold text-gray-800">
            {user.name}
          </h3>
        )}

        {edit ? (
          <input
            type="email"
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            placeholder="Enter Email"
            className="p-2 border rounded-lg"
          />
        ) : (
          <p className="text-gray-600">{user.email}</p>
        )}

        {edit ? (
          <input
            type="text"
            name="phone"
            value={user.phone || ""}
            onChange={handleChange}
            placeholder="Enter Phone Number"
            className="p-2 border rounded-lg"
          />
        ) : (
          <p className="text-gray-600">{user.phone}</p>
        )}

      </div>

    </div>


    {/* RIGHT SIDE EDIT BUTTON */}

    <div>

      {edit ? (
        <button
          onClick={handleSave}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setEdit(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Edit
        </button>
      )}

    </div>

  </div>

</div>

       {/* TABS */}
          <div className="flex gap-6 mt-6 border-b pb-2 text-gray-600 font-medium">
            <Tab icon={<FaUser />} label="Profile" value="profile" {...{ activeTab, setActiveTab }} />
            <Tab icon={<FaFileMedical />} label="Prescriptions" value="prescriptions" {...{ activeTab, setActiveTab }} />
            <Tab icon={<FaFlask />} label="Test Reports" value="reports" {...{ activeTab, setActiveTab }} />
            <Tab icon={<FaFileUpload />} label="Documents" value="documents" {...{ activeTab, setActiveTab }} />
            <Tab icon={<FaHeartbeat />} label="Vital Signs" value="vitals" {...{ activeTab, setActiveTab }} />
            <Tab icon={<FaPhoneAlt />} label="Emergency" value="emergency" {...{ activeTab, setActiveTab }} />
          </div>

          <div className="mt-8">

            {activeTab === "profile" && (
              <ProfileSection user={user} setUser={setUser} />
            )}

            {activeTab === "prescriptions" && (
              <PrescriptionSection />
            )}

            {activeTab === "reports" && (
              <ReportSection />
            )}

            {activeTab === "documents" && (
              <DocumentSection />
            )}

            {activeTab === "vitals" && (
              <VitalSection />
            )}

            {activeTab === "emergency" && (
              <EmergencySection />
            )}

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

/* ---------------- TAB ---------------- */
function Tab({ icon, label, value, activeTab, setActiveTab }) {
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`flex items-center gap-2 pb-2 ${
        activeTab === value
          ? "text-blue-600 border-b-2 border-blue-600"
          : "hover:text-blue-600"
      }`}
    >
      {icon} {label}
    </button>
  );
}

/* ---------------- PROFILE SECTION ---------------- */
function ProfileSection({ user, setUser }) {
  const [edit, setEdit] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const updatedUser = { ...user, profileImage: reader.result };
      setUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updated = users.map((u) => (u.id === user.id ? user : u));
    localStorage.setItem("users", JSON.stringify(updated));
    localStorage.setItem("currentUser", JSON.stringify(user));
    toast.success("Profile Updated");
    setEdit(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <div className="flex justify-between mb-6">
        <h3 className="text-xl font-bold text-blue-700">Personal Details</h3>
        {edit ? (
          <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded-lg">
            Save
          </button>
        ) : (
          <button onClick={() => setEdit(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Edit
          </button>
        )}
      </div>

      {edit && (
        <input type="file" onChange={handlePhoto} className="mb-6" />
      )}

      
       {/* 6 Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Personal Info */}
        <div className="bg-blue-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-blue-700 mb-3">Personal Information</h4>

          <Input label="Age" name="age" user={user} edit={edit} handleChange={handleChange} />
          <Input label="Gender" name="gender" user={user} edit={edit} handleChange={handleChange} />
          <Input label="Blood Group" name="blood" user={user} edit={edit} handleChange={handleChange} />
        </div>


        {/* Physical Details */}
        <div className="bg-green-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-green-700 mb-3">Physical Details</h4>

          <Input label="Height" name="height" user={user} edit={edit} handleChange={handleChange} />
          <Input label="Weight" name="weight" user={user} edit={edit} handleChange={handleChange} />
          <Input label="BMI" name="bmi" user={user} edit={edit} handleChange={handleChange} />
        </div>


        {/* Lifestyle */}
        <div className="bg-purple-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-purple-700 mb-3">Lifestyle</h4>

          <Input label="Smoking" name="smoking" user={user} edit={edit} handleChange={handleChange} />
          <Input label="Alcohol" name="alcohol" user={user} edit={edit} handleChange={handleChange} />
        </div>


        {/* Insurance */}
        <div className="bg-orange-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-orange-700 mb-3">Insurance</h4>

          <Input label="Provider" name="provider" user={user} edit={edit} handleChange={handleChange} />
          <Input label="Insurance Number" name="insuranceNumber" user={user} edit={edit} handleChange={handleChange} />
        </div>


        {/* Medical Conditions */}
        <div className="bg-red-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-red-700 mb-3">Medical Conditions</h4>

          <Input label="Condition" name="condition" user={user} edit={edit} handleChange={handleChange} />
        </div>


        {/* Allergies */}
        <div className="bg-yellow-100 p-5 rounded-xl shadow">
          <h4 className="font-semibold text-yellow-700 mb-3">Allergies</h4>

          <Input label="Allergy" name="allergy" user={user} edit={edit} handleChange={handleChange} />
        </div>

      </div>
    </div>
  );
}

function Input({ label, name, user, edit, handleChange }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      {edit ? (
        <input
          type="text"
          name={name}
          value={user[name] || ""}
          onChange={handleChange}
          className="w-full mt-1 p-2 border rounded-lg"
        />
      ) : (
        <p className="mt-1">{user[name] || "Not set"}</p>
      )}
    </div>
  );
}

/* ---------------- PRESCRIPTION SECTION ---------------- */
{/*function PrescriptionSection() {

  const [form, setForm] = useState({
    doctor: "",
    medicine: "",
    dosage: "",
    frequency: "",
    duration: "",
    date: ""
  });

  const [list, setList] = useState(
    JSON.parse(localStorage.getItem("prescriptions")) || []
  );


  const addPrescription = () => {

    if (!form.doctor || !form.medicine) {
      toast.error("Please fill all required fields");
      return;
    }

    const updated = [...list, form];

    setList(updated);

    localStorage.setItem("prescriptions", JSON.stringify(updated));

    toast.success("Prescription Added");

    setForm({
      doctor: "",
      medicine: "",
      dosage: "",
      frequency: "",
      duration: "",
      date: ""
    });
  };
 const deletePrescription = (index) => {

  const updated = list.filter((_, i) => i !== index);

  setList(updated);

  localStorage.setItem("prescriptions", JSON.stringify(updated));

  toast.success("Prescription Deleted");

};

  const downloadPDF = (p) => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Medical Prescription", 20, 20);

    doc.setFontSize(12);

    doc.text(`Doctor: ${p.doctor}`, 20, 40);
    doc.text(`Medicine: ${p.medicine}`, 20, 50);
    doc.text(`Dosage: ${p.dosage}`, 20, 60);
    doc.text(`Frequency: ${p.frequency}`, 20, 70);
    doc.text(`Duration: ${p.duration}`, 20, 80);
    doc.text(`Date: ${p.date}`, 20, 90);

    doc.save("prescription.pdf");
  };


  return (
    <SectionWrapper title="Prescription History">

      {/* FORM */}
{/*<div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl shadow-md mb-6 border border-blue-100">

  <h3 className="text-xl font-bold text-blue-700 mb-4">
    Add Prescription
  </h3>
      <div className="grid md:grid-cols-2 gap-3 mb-6">

        <input
          placeholder="Doctor Name"
          value={form.doctor}
          onChange={(e) => setForm({ ...form, doctor: e.target.value })}
          className="inputStyle"
        />

        <input
          placeholder="Medicine"
          value={form.medicine}
          onChange={(e) => setForm({ ...form, medicine: e.target.value })}
          className="inputStyle"
        />

        <input
          placeholder="Dosage (ex: 1g)"
          value={form.dosage}
          onChange={(e) => setForm({ ...form, dosage: e.target.value })}
          className="inputStyle"
        />

        <input
          placeholder="Frequency (ex: Twice daily)"
          value={form.frequency}
          onChange={(e) => setForm({ ...form, frequency: e.target.value })}
          className="inputStyle"
        />

        <input
          placeholder="Duration (ex: 5 days)"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
          className="inputStyle"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="inputStyle"
        />
        </div>

        <button onClick={addPrescription} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2">
          <FaPlus /> Add Prescription
        </button>

      </div>


      {/* PRESCRIPTION CARDS */}

     {/*} <div className="grid md:grid-cols-2 gap-6">

        {list.map((p, i) => (

          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
          >

            {/* Header */}

            {/*<div className="flex justify-between items-center mb-4">

              <div className="flex items-center gap-3">

                <div className="bg-green-100 p-3 rounded-lg">
                  <FaUserMd className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Dr. {p.doctor}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Prescription
                  </p>
                </div>

              </div>
 <div className="flex items-center gap-3">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                PRESCRIBED
              </span>
 <button
            onClick={() => deletePrescription(i)}
            className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-xs hover:bg-red-200"
          >
            Delete
          </button>
            </div>
            </div>


            {/* Medicine Details */}

            {/*<div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">

              <div>
                <p className="text-xs text-gray-500">Medicine</p>
                <p className="font-semibold text-blue-700">
                  {p.medicine}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Dosage</p>
                <p>{p.dosage}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Frequency</p>
                <p>{p.frequency}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Duration</p>
                <p>{p.duration}</p>
              </div>

            </div>



   
            {/* Footer */}

           {/*} <div className="flex justify-between items-center mt-4 text-sm">

              <span className="text-gray-500">
                Date: {p.date}
              </span>

              <button
                onClick={() => downloadPDF(p)}
                className="flex items-center gap-2 text-blue-600 hover:underline"
              >
                <FaDownload /> Download PDF
              </button>

            </div>

          </div>
        ))}

      </div>

    </SectionWrapper>
  );
}

*/}

function PrescriptionSection() {

  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {

    const patient =
      JSON.parse(localStorage.getItem("patientUser"));

    const appointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const patientPrescriptions = appointments
      .filter(
        (a) =>
          a.prescription &&
    
    patient &&
    a.patientName?.trim().toLowerCase() === patient?.name?.trim().toLowerCase()
      )
      .map((a) => a.prescription);

    setPrescriptions(patientPrescriptions);

  }, []);

  

  const downloadPDF = (p) => {

    const { jsPDF } = require("jspdf");

    const doc = new jsPDF();

    const logo = "/hospital-logo.png";

    doc.addImage(logo, "PNG", 15, 10, 30, 30);

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");

    doc.text(
      "City Care Hospital",
      105,
      20,
      { align: "center" }
    );

    doc.setFontSize(11);

    doc.text(
      "123 Health Street, Pune",
      105,
      28,
      { align: "center" }
    );

    doc.text(
      "Phone: +91 9876543210",
      105,
      34,
      { align: "center" }
    );

    doc.line(10, 45, 200, 45);

    doc.setFontSize(12);

    doc.text(`Doctor: Dr. ${p.doctor}`, 20, 60);

    doc.text(`Date: ${p.date}`, 150, 60);

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");

    doc.text(
      "Prescription",
      105,
      80,
      { align: "center" }
    );

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    doc.text(`Medicine: ${p.medicine}`, 20, 100);

    doc.text(`Dosage: ${p.dosage}`, 20, 110);

    doc.text(`Frequency: ${p.frequency}`, 20, 120);

    doc.text(`Duration: ${p.duration}`, 20, 130);

    const sign = "/doctor-sign.png";

    doc.addImage(sign, "PNG", 140, 150, 40, 20);

    doc.text(
      "Doctor Signature",
      145,
      175
    );

    doc.setFontSize(10);

    doc.text(
      "This is a digitally generated prescription.",
      105,
      270,
      { align: "center" }
    );

    doc.save("prescription.pdf");
  };

  return (

    <SectionWrapper title="Prescription History">

      {prescriptions.length === 0 ? (

        <p className="text-gray-500">
          No prescriptions yet
        </p>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {prescriptions.map((p, i) => (

            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-3">

                  <div className="bg-green-100 p-3 rounded-lg">
                    <FaUserMd className="text-green-600" />
                  </div>

                  <div>

                    <h3 className="font-semibold text-gray-800">
                       {p.doctor}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Prescription
                    </p>

                  </div>

                </div>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                  PRESCRIBED
                </span>

              </div>

              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">

                <div>
                  <p className="text-xs text-gray-500">
                    Medicine
                  </p>
                  <p className="font-semibold text-blue-700">
                    {p.medicine}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Dosage
                  </p>
                  <p>{p.dosage}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Frequency
                  </p>
                  <p>{p.frequency}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Duration
                  </p>
                  <p>{p.duration}</p>
                </div>

              </div>

              <div className="flex justify-between items-center mt-4 text-sm">

                <span className="text-gray-500">
                 FollowUp Date: {p.date}
                </span>

                <button
                  onClick={() => downloadPDF(p)}
                  className="flex items-center gap-2 text-blue-600 hover:underline"
                >
                  <FaDownload /> Download PDF
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </SectionWrapper>

  );
}


/*---------------------Report Section-------------------------- */
function ReportSection() {

  const [reports, setReports] = useState([]);

  useEffect(() => {

    const patient =
      JSON.parse(localStorage.getItem("patientUser"));

    const allReports =
      JSON.parse(localStorage.getItem("reports")) || [];

    // only this patient's reports
    const patientReports =
      allReports.filter(
        (r) => r.patientName?.trim().toLowerCase() ===
      patient?.name?.trim().toLowerCase()
      );

    setReports(patientReports);

  }, []);

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">

      {/* TITLE */}

      <h2 className="text-xl font-bold text-blue-700 mb-6">
        Test Reports
      </h2>

      {reports.length === 0 ? (

        <p className="text-gray-500">
          No reports available
        </p>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {reports.map((r, i) => (

            <div
              key={i}
              className="bg-white border rounded-xl shadow p-5"
            >

              {/* HEADER */}

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-3">

                  <div className="bg-purple-100 p-2 rounded-lg">
                    <FaFileMedical className="text-purple-600" />
                  </div>

                  <div>

                    <h3 className="font-semibold">
                      {r.test}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Dr. {r.doctor}
                    </p>

                  </div>

                </div>

              </div>

              {/* REPORT DETAILS */}

              <div className="bg-purple-50 p-3 rounded-lg grid grid-cols-2 gap-3">

                <div>

                  <p className="text-xs text-gray-500">
                    Test
                  </p>

                  <p className="font-semibold">
                    {r.test}
                  </p>

                </div>

                <div>

                  <p className="text-xs text-gray-500">
                    Result
                  </p>

                  <p className="font-semibold text-green-600">
                    {r.result}
                  </p>

                </div>

              </div>

              <div className="mt-3 text-sm text-gray-500">
                Date: {r.date}
              </div>

              {/* DOWNLOAD BUTTON */}

              <div className="mt-4 flex justify-end">

                <a
                  href={r.file}
                  download="medical-report"
                  className="flex items-center gap-2 text-blue-600 hover:underline"
                >
                  <FaDownload />
                  Download
                </a>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}
/* ---------------- DOCUMENT SECTION ---------------- */
function DocumentSection() {
  const [form, setForm] = useState({ name: "", category: "" });
  const [file, setFile] = useState(null);
  const [docs, setDocs] = useState([]);

   useEffect(() => {
    const data = JSON.parse(localStorage.getItem("documents")) || [];
    setDocs(data);
  }, []);

  const handleFile = (e) => {
    const file=e.target.files?.[0];
    const reader = new FileReader();

    if(!file){
      return;

    }
    

    reader.onloadend = () => {
      setFile({data:reader.result,type:file.type});
    };

    reader.readAsDataURL(file);
  };

  const addDocument = () => {
     if (!form.name || !file) {
      toast.error("Upload document first");
      return;
    }

    const newDoc = {
      ...form,
      file:file.data,
      type:file.type
    };

    const updated = [...docs, newDoc];

    setDocs(updated);

    localStorage.setItem("documents", JSON.stringify(updated));

    toast.success("Document Uploaded");

    setForm({
      name: "",
      category: ""
    });

  };

  const deleteDoc = (index) => {

    const updated = docs.filter((_, i) => i !== index);

    setDocs(updated);

    localStorage.setItem("documents", JSON.stringify(updated));

    toast.success("Document Deleted");

  };

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">

      <h2 className="text-xl font-bold text-indigo-700 mb-6">
        Medical Documents
      </h2>


      {/* Upload Section */}

      <div className="bg-indigo-50 p-5 rounded-xl mb-6">

        <div className="grid md:grid-cols-3 gap-3">

          <input
            placeholder="Document Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="inputStyle"
          />

          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="inputStyle"
          >
            <option value="">Select Category</option>
            <option>Prescription</option>
            <option>Lab Report</option>
            <option>Scan</option>
            <option>Insurance</option>
          </select>

          <input type="file" onChange={handleFile} />

        </div>

        <button
          onClick={addDocument}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaUpload /> Upload Document
        </button>

      </div>


      {/* Document Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        {docs.map((d, i) => (

          <div
            key={i}
            className="bg-white border rounded-xl shadow p-5 hover:shadow-lg transition"
          >

            <div className="flex justify-between items-center mb-4">

              <div className="flex items-center gap-3">

                <div className="bg-red-100 p-2 rounded-lg">
                  {d.type==="application/pdf" ? (
                    <FaFilePdf className="text-red-600" />
                  ) : (
                    <FaImage className="text-blue-600" />
                  )}
                </div>

                <div>
                  <h3 className="font-semibold">{d.name}</h3>
                  <p className="text-sm text-gray-500">
                    {d.category}
                  </p>
                </div>

              </div>

              <button
                onClick={() => deleteDoc(i)}
                className="text-red-600"
              >
                <FaTrash />
              </button>

            </div>


            <a
              href={d.file}
              target="_blank"
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              Preview Document
            </a>

          </div>

        ))}

      </div>

    </div>
  );
}

/* ---------------- VITAL SIGNS ---------------- */
function VitalSection() {

  const [vitals, setVitals] = useState([]);

  useEffect(() => {

    const patient =
      JSON.parse(localStorage.getItem("patientUser"));

    const allVitals =
      JSON.parse(localStorage.getItem("vitals")) || [];

    const patientVitals =
      allVitals.filter(
        (v) => v.patientName?.trim().toLowerCase() === patient?.name?.trim().toLowerCase()
      );

    setVitals(patientVitals);

  }, []);

  return (

    <SectionWrapper title="Vital Signs">

      {vitals.length === 0 ? (

        <p className="text-gray-500">
          No Vital Records
        </p>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {vitals.map((v, i) => (

            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >

              {/* HEADER */}

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-3">

                  <div className="bg-red-100 p-3 rounded-lg">
                    <FaHeartbeat className="text-red-600"/>
                  </div>

                  <div>

                    <h3 className="font-semibold text-gray-800">
                      Vital Checkup
                    </h3>

                    <p className="text-sm text-gray-500">
                       {v.doctor}
                    </p>

                  </div>

                </div>

                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                  VITAL
                </span>

              </div>

              {/* DATA */}

              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">

                <div>
                  <p className="text-xs text-gray-500">Blood Pressure</p>
                  <p className="font-semibold">{v.bp}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Heart Rate</p>
                  <p>{v.heartRate} bpm</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Temperature</p>
                  <p>{v.temperature} °C</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Weight</p>
                  <p>{v.weight} kg</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Oxygen</p>
                  <p>{v.oxygen}%</p>
                </div>

              </div>

              <div className="mt-4 text-sm text-gray-500 flex items-center gap-2">
                <FaCalendarAlt />
                {v.date}
              </div>

            </div>

          ))}

        </div>

      )}

    </SectionWrapper>

  );

}


/* ---------------- EMERGENCY ---------------- */
function EmergencySection() {

  const [form, setForm] = useState({
    name: "",
    relation: "",
    phone: ""
  });

  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("emergencyContacts")) || [];
    setContacts(data);
  }, []);

  const addContact = () => {

    if (!form.name || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }

    const updated = [...contacts, form];

    setContacts(updated);

    localStorage.setItem("emergencyContacts", JSON.stringify(updated));

    toast.success("Contact Added");

    setForm({
      name: "",
      relation: "",
      phone: ""
    });

  };

  const deleteContact = (index) => {

    const updated = contacts.filter((_, i) => i !== index);

    setContacts(updated);

    localStorage.setItem("emergencyContacts", JSON.stringify(updated));

    toast.success("Contact Deleted");

  };

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-bold text-red-600">
          Emergency Contacts
        </h2>

        <button
          onClick={addContact}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Contact
        </button>

      </div>


      {/* EMERGENCY INFO BOX */}

      <div className="bg-red-50 border border-red-200 p-5 rounded-xl mb-6 grid md:grid-cols-2 gap-6">

        <div>

          <div className="flex items-center gap-2 mb-3">

            <FaExclamationCircle className="text-red-600" />

            <h3 className="font-semibold text-red-600">
              Emergency Information
            </h3>

          </div>

          <ul className="text-sm text-red-600 list-disc ml-5">

            <li>Call emergency services: 911</li>
            <li>Contact your primary doctor</li>
            <li>Notify emergency contacts</li>

          </ul>

        </div>


        <div>

          <h3 className="font-semibold text-red-600 mb-3">
            Important Medical Info
          </h3>

          <ul className="text-sm text-red-600 list-disc ml-5">

            <li>Blood Type: A+</li>
            <li>Allergies: None known</li>
            <li>Conditions: None reported</li>

          </ul>

        </div>

      </div>


      {/* ADD CONTACT FORM */}

      <div className="bg-gray-50 p-5 rounded-xl mb-6">

        <div className="grid md:grid-cols-3 gap-3">

          <input
            placeholder="Contact Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="inputStyle"
          />

          <input
            placeholder="Relation"
            value={form.relation}
            onChange={(e) =>
              setForm({ ...form, relation: e.target.value })
            }
            className="inputStyle"
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            className="inputStyle"
          />

        </div>

      </div>


      {/* CONTACT CARDS */}

      <div className="grid md:grid-cols-2 gap-6">

        {contacts.map((c, i) => (

          <div
            key={i}
            className="bg-white border rounded-xl shadow p-5 flex justify-between items-center"
          >

            <div className="flex items-center gap-3">

              <div className="bg-yellow-100 p-3 rounded-lg">
                <FaPhoneAlt className="text-yellow-600" />
              </div>

              <div>

                <h3 className="font-semibold">
                  {c.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {c.relation}
                </p>

                <p className="text-sm font-medium">
                  {c.phone}
                </p>

              </div>

            </div>

            <button
              onClick={() => deleteContact(i)}
              className="text-red-600"
            >
              <FaTrash />
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

/* ---------------- REUSABLE ---------------- */
function SectionWrapper({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-blue-700 mb-4">{title}</h3>
      {children}
    </div>
  );
}