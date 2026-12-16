
import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    destination: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    duration: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "General",
        "Adventure",
        "Beach",
        "Cultural",
        "Family",
        "Pilgrimage",
        "Wildlife",
      ],
      default: "General",
      trim: true,
    },

    inclusions: {
      type: [{ type: String, trim: true, maxlength: 200 }],
      default: [],
    },

    exclusions: {
      type: [{ type: String, trim: true, maxlength: 200 }],
      default: [],
    },

    itinerary: {
      type: [{ type: String, trim: true, maxlength: 500 }],
      default: [],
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
  { timestamps: true }
);

const Package = mongoose.model("Package", packageSchema);

export default Package;
