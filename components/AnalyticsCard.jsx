"use client";

export default function AnalyticsCards({ slots }) {
  const total = slots.length;
  const booked = slots.filter(s => s.isBooked).length;
  const available = slots.filter(s => !s.isBooked).length;

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-8">
      <Card title="Total Slots" value={total} />
      <Card title="Booked Slots" value={booked} />
      <Card title="Available Slots" value={available} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white shadow-lg p-6 rounded-2xl">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-3xl font-bold text-blue-600">{value}</p>
    </div>
  );
}