import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  name: { 
    type: String,
    required: true, 
    trim: true
   },

  email:{
       type: String,
       required: true,
       trim: true 
    },

  eventId: {
      type: String,
      required: true
    }
    }, { timestamps: true });

export default mongoose.models.Registration || mongoose.model("Registration", registrationSchema);
