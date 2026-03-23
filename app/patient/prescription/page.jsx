"use client";

import { useEffect,useState } from "react";

export default function PatientPrescription(){

 const [data,setData] = useState([]);

 useEffect(()=>{

 const prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];
 const patient = JSON.parse(localStorage.getItem("currentUser"));

 const myData = prescriptions.filter(p=>p.patient === patient.name);

 setData(myData);

 },[]);

 const download = (text) => {

 const blob = new Blob([text],{type:"text/plain"});
 const url = URL.createObjectURL(blob);

 const a = document.createElement("a");
 a.href=url;
 a.download="prescription.txt";
 a.click();

 };

 return(

 <div className="p-10">

 <h1 className="text-2xl font-bold mb-6">
 My Prescriptions
 </h1>

 {data.map((p,i)=>(
 <div key={i} className="bg-white p-6 shadow rounded mb-4">

 <p>{p.medicine}</p>

 <button
 onClick={()=>download(p.medicine)}
 className="bg-green-600 text-white px-4 py-2 mt-3"
 >
 Download
 </button>

 </div>
 ))}

 </div>

 );
}