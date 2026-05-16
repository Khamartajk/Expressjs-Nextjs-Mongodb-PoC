import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connect from "./config/db.js";
import eventRoutes from "./routes/eventRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";

dotenv.config();
/* Connect DB */


const app = express();




/* Middlewares */
app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/events", eventRoutes);
app.use("/api/registration", registrationRoutes);

/* Server */
const PORT = process.env.PORT || 5000;

//app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const startServer = async () => {
  try {
    await connect();
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();