
import mongoose from "mongoose";
import Inquiry from "../models/Inquiry.js";

// Create new inquiry
export const createInquiry = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      subject,
      serviceType,
      from,
      destination,
      travelDate,
      passengers,
      message,
    } = req.body;

    const nameValue = typeof name === "string" ? name.trim() : "";
    const phoneValue = typeof phone === "string" ? phone.trim() : "";
    const emailValue =
      typeof email === "string" ? email.trim().toLowerCase() : "";
    const serviceValue =
      typeof serviceType === "string" ? serviceType.trim() : "";
    const destinationValue =
      typeof destination === "string" ? destination.trim() : "";
    const passengerCount = Number(passengers);
    const travelDateValue = new Date(travelDate);

    if (
      !nameValue ||
      !phoneValue ||
      !emailValue ||
      !serviceValue ||
      !destinationValue ||
      !travelDate ||
      passengers === undefined ||
      passengers === null ||
      passengers === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    if (!/^\d{10}$/.test(phoneValue)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (
      ![
        "Flight",
        "Hotel",
        "Train",
        "Bus",
        "Cab",
        "Activity",
        "Visa",
        "Other",
        "Holiday Package",
      ].includes(serviceValue)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid travel service.",
      });
    }

    if (!Number.isInteger(passengerCount) || passengerCount < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of passengers must be at least 1.",
      });
    }

    if (Number.isNaN(travelDateValue.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid travel date.",
      });
    }

    const inquiry = await Inquiry.create({
      name: nameValue,
      phone: phoneValue,
      email: emailValue,
      subject:
        typeof subject === "string"
          ? subject.trim().slice(0, 160)
          : "",
      serviceType: serviceValue,
      from: typeof from === "string" ? from.trim() : "",
      destination: destinationValue,
      travelDate: travelDateValue,
      passengers: passengerCount,
      message: typeof message === "string" ? message.trim() : "",
    });

    res.status(201).json({
      success: true,
      message: "Your inquiry submitted successfully!",
      data: inquiry,
    });
  } catch (error) {
    console.error("Create Inquiry Error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to submit your inquiry. Please try again.",
    });
  }
};

// Get all inquiries
export const getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: inquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateInquiryStatus = async (req, res) => {
  try {
    const { status, adminReply } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Replied",
      "Confirmed",
      "Rejected",
      "Closed",
      "Contacted",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry status.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry ID.",
      });
    }

    if (adminReply !== undefined && typeof adminReply !== "string") {
      return res.status(400).json({
        success: false,
        message: "Admin reply must be text.",
      });
    }

    if (typeof adminReply === "string" && adminReply.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Admin reply must be 2000 characters or fewer.",
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    const reply = typeof adminReply === "string" ? adminReply.trim() : inquiry.adminReply;

    if (status === "Replied" && !reply) {
      return res.status(400).json({
        success: false,
        message: "Add an admin reply before marking this inquiry as replied.",
      });
    }

    inquiry.status = status;
    if (adminReply !== undefined) {
      inquiry.adminReply = reply;
    }
    await inquiry.save();

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully",
      data: inquiry,
    });
  } catch (error) {
    console.error("Update Inquiry Error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to update inquiry.",
    });
  }
};