import express from "express";
import Registration from "../models/registrationSchema.js";

const router = express.Router();

/* -----------------------------
   1️⃣ POST /api/registration
   Register a student for an event
---------------------------------*/
router.post("/", async (req, res) => {
  console.log("BACKEND: Body received →", req.body);

  try {
    const registration = await Registration.create(req.body);
    console.log("BACKEND: Saved to DB →", registration._id);

    res.status(201).json({ message: "Registered successfully", registration });
  } catch (err) {
    console.error("BACKEND: Error →", err.message);
    res.status(400).json({ message: "Registration failed" });
  }
});

/* -----------------------------
   2️⃣ GET /api/registration/event/:eventId
   Fetch all registrations for a specific event
---------------------------------*/
router.get("/event/:eventId", async (req, res) => {
  const { eventId } = req.params;
  console.log("BACKEND: Fetch registrations for eventId →", eventId);

  try {
    const registrations = await Registration.find({ eventId });
    console.log(`BACKEND: Found ${registrations.length} registrations`);

    res.status(200).json({ registrations });
  } catch (err) {
    console.error("BACKEND: Error fetching registrations →", err.message);
    res.status(400).json({ message: "Failed to fetch registrations" });
  }
});

export default router;
