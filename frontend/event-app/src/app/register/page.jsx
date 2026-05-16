"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../../services/api";
import Link from "next/link";

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const eventIdFromURL = searchParams.get("eventId");

  const [form, setForm] = useState({
    name: "",
    email: "",
    eventId: "",
  });

  // STEP A: Read eventId from URL and auto-fill it
  useEffect(() => {
    console.log("STEP A: eventId from URL →", eventIdFromURL);

    if (eventIdFromURL) {
      setForm((prev) => ({
        ...prev,
        eventId: eventIdFromURL,
      }));
    }
  }, [eventIdFromURL]);

  const handleSubmit = async () => {
    console.log("STEP 1: Button clicked");
    console.log("STEP 2: Form data before API call →", form);

    if (!form.name || !form.email || !form.eventId) {
      alert("All fields are required");
      console.log("STEP 2.5: Validation failed");
      return;
    }

    const payload = {
      name: form.name,
      email: form.email,
      eventId: form.eventId,
    };

    console.log("STEP 3: Payload →", payload);

    try {
      console.log("STEP 4: Sending POST request...");

      const res = await api.post("/registration", payload);

      console.log("STEP 5: Backend response →", res.data);

      alert("Registered successfully");

      // Reset only name & email so next student can register
      setForm((prev) => ({
        ...prev,
        name: "",
        email: "",
      }));
    } catch (error) {
      console.log("STEP X: ERROR occurred");

      if (error.response) {
        console.log("Backend responded with error →", error.response.data);
      } else {
        console.log("Network / server error →", error.message);
      }
    }
  };

  return (
    <main className="flex flex-col items-center justify-center mt-10 m-auto border w-[400px] p-10">
      <h2 className="text-xl font-semibold">Event Registration</h2>
      <br />

      <input
        className="border-2 p-2 w-full"
        placeholder="Name"
        value="{form.name}"
        onChange={(e) => {
          console.log("Name changed:", e.target.value);
          setForm({ ...form, name: e.target.value });
        }}
      />
      <br />

      <input
        className="border-2 p-2 w-full"
        placeholder="Email"
        value={form.email}
        onChange={(e) => {
          console.log("Email changed:", e.target.value);
          setForm({ ...form, email: e.target.value });
        }}
      />
      <br />

      {/* Auto-filled Event ID */}
      <input
        className="border-2 p-2 w-full cursor-not-allowed"
        placeholder="Event ID"
        value={form.eventId}
        readOnly
      />
      <br />

      <button className="border-2 p-2 rounded-lg w-full" onClick={handleSubmit}>
        Submit
      </button><br/><br/>
      <Link href="/" className="text-blue-500 underline">
        Back to Home
      </Link>
    </main>
  );
}
