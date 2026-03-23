"use client";
import toast from "react-hot-toast";

export default function SlotList({ slots, refresh }) {

  const deleteSlot = (id) => {
    const updated = slots.filter(s => s.id !== id);
    localStorage.setItem("slots", JSON.stringify(updated));
    toast.success("Slot deleted");
    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-semibold mb-6">All Slots</h2>

      {slots.map(slot => (
        <div key={slot.id}
          className="flex justify-between items-center border-b py-3">
          <div>
            <p>{slot.date} | {slot.time}</p>
            <p className="text-sm text-gray-500">
              {slot.appointmentType} | Max: {slot.maxPatients}
            </p>
          </div>

          <button
            onClick={()=>deleteSlot(slot.id)}
            className="text-red-500">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}