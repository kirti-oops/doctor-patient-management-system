"use client";

import { useEffect,useState } from "react";

export default function BookAppointment(){

 const [slots,setSlots] = useState([]);

 useEffect(()=>{

 const data = JSON.parse(localStorage.getItem("slots")) || [];

 const available = data.filter(s=>!s.booked);

 setSlots(available);

 },[]);

 const bookSlot = (slot) => {

 const patient = JSON.parse(localStorage.getItem("currentUser"));

 let slots = JSON.parse(localStorage.getItem("slots"));

 slots = slots.map(s=>{
  if(s.id === slot.id){
   return {...s, booked:true}
  }
  return s;
 });

 localStorage.setItem("slots",JSON.stringify(slots));

 let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

 appointments.push({
  id:slot.id,
  patient:patient.name,
  date:slot.date,
  time:slot.time
 });

 localStorage.setItem("appointments",JSON.stringify(appointments));

 alert("Appointment Booked");

 };

 return(

 <div className="p-10">

 <h1 className="text-2xl font-bold mb-6">
 Available Slots
 </h1>

 <div className="grid grid-cols-3 gap-6">

 {slots.map((slot)=>(
   <div key={slot.id} className="bg-white shadow p-6 rounded">

   <p>Date: {slot.date}</p>
   <p>Time: {slot.time}</p>

   <button
   onClick={()=>bookSlot(slot)}
   className="bg-green-600 text-white px-4 py-2 mt-3"
   >
   Book
   </button>

   </div>
 ))}

 </div>

 </div>

 );
}