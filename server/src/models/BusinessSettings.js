
import mongoose from "mongoose";

const businessSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
    },

    businessName: {
      type: String,
      default: "Vardhaman Tours & Travels",
    },

    phone: {
      type: String,
      default: "",
    },

    whatsapp: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    mapEmbedUrl: {
      type: String,
      default: "",
    },

    mapDirectionsUrl: {
      type: String,
      default: "",
    },

    openingHours: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    socialLinks: {
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const BusinessSettings = mongoose.model(
  "BusinessSettings",
  businessSettingsSchema
);

export default BusinessSettings;
