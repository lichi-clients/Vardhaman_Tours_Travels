
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "flights",
        "hotels",
        "trains",
        "buses",
        "cabs",
        "activities",
        "visa",
        "other",
      ],
      default: "other",
      trim: true,
    },
    priceLabel: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },
    bookingMode: {
      type: String,
      enum: ["Enquiry", "Booking Request"],
      default: "Enquiry",
    },
    displayOrder: {
      type: Number,
      min: 0,
      max: 999,
      default: 0,
    },
    icon: {
      type: String,
      default: "Plane",
    },
    image: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Service = mongoose.model("Service", serviceSchema);

export default Service;
