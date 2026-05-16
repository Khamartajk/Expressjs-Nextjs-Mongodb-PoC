import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true 
  },

  description: {
     type: String,
      required: true,
       trim: true
       },

  date: { 
    type: String,
     required: true
    }
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model("Event", eventSchema);

