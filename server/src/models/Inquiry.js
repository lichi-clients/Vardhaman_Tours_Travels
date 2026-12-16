
import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    subject: {
      type: String,
      trim: true,
      default: "",
      maxlength: 160,
    },

    serviceType: {
      type: String,
      enum: [
        "Flight",
        "Hotel",
        "Train",
        "Bus",
        "Cab",
        "Activity",
        "Visa",
        "Other",
        "Holiday Package",
      ],
      required: true,
    },

    from: {
      type: String,
      trim: true,
    },

    destination: {
      type: String,
      required: true,
      trim: true,
    },

    travelDate: {
      type: Date,
      required: true,
    },

    passengers: {
      type: Number,
      required: true,
      min: 1,
    },

    message: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "In Progress",
        "Replied",
        "Confirmed",
        "Rejected",
        "Closed",
        "Contacted",
        "Cancelled",
      ],
      default: "Pending",
    },

    adminReply: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

const Inquiry = mongoose.model("Inquiry", inquirySchema);

export default Inquiry;
