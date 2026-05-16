"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../../services/api";
import Link from "next/link";

export default function ViewRegistrationsPage() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId"); // get ID from URL

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!eventId) return;

    const fetchRegistrations = async () => {
      try {
        const res = await api.get(`/registration/event/${eventId}`);
        setRegistrations(res.data.registrations);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching registrations:", error);
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, [eventId]);

  if (!eventId)
    return (
      <p className="text-center mt-10 text-red-500">No Event ID provided!</p>
    );

  if (loading)
    return <p className="text-center mt-10">Loading registrations...</p>;

  return (
    <main className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Registered Students
      </h1>

      {registrations.length === 0 ? (
        <p className="text-gray-600 text-center">No students registered yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {registrations.map((r) => (
            <div
              key={r._id}
              className="
                flex flex-col justify-between
                border rounded-xl
                p-4
                bg-white
                shadow-sm
                hover:shadow-md
                transition
                h-full
              "
            >
              <div className="flex flex-col gap-1 mb-4">
                <span className="text-lg font-semibold text-gray-800">
                  {r.name}
                </span>
                <span className="text-sm text-gray-600">{r.email}</span>
                <span className="text-sm text-gray-500">
                  Event ID: {r.eventId}
                </span>
              </div>

              {/* Optional: Go back to events page */}
              <Link
                href="/"
                className="
                  mt-auto
                  px-4 py-2
                  text-center
                  bg-blue-600 text-white
                  rounded-lg
                  hover:bg-blue-700
                  transition
                  text-sm font-medium
                "
              >
                Back to Events
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
