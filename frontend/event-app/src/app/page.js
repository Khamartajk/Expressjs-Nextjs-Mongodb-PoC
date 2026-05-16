"use client";

import { useEffect, useState } from "react";
import { api } from "../services/api";
import Link from "next/link";

export default function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/events").then((res) => setEvents(res.data));
  }, []);

  return (
    <main className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Upcoming Events</h1>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((e) => (
          <div
            key={e._id}
            className="
          flex flex-col justify-between
          border rounded-xl
          p-4
          bg-white
          shadow-sm
          hover:shadow-lg
          transition
          h-full
        "
          >
            {/* Event details */}
            <div className="flex flex-col gap-2 mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{e.title}</h3>
              <p className="text-sm text-gray-600">{e.description}</p>
              <p className="text-sm text-gray-500">📅 {e.date}</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-auto">
              <Link
                href={`/register?eventId=${e._id}`}
                className="
              flex-1
              text-center
              px-4 py-2
              bg-blue-600 text-white
              rounded-lg
              hover:bg-blue-700
              transition
              text-sm font-medium
            "
              >
                Register
              </Link>

              <Link
                href={`/viewregistrations?eventId=${e._id}`}
                className="
              flex-1
              text-center
              px-4 py-2
              bg-green-600 text-white
              rounded-lg
              hover:bg-green-700
              transition
              text-sm font-medium
            "
              >
                View Registrations
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
