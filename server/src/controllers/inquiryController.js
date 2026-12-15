
import Inquiry from "../models/Inquiry.js";

// Create new inquiry
export const createInquiry = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      serviceType,
      from,
      destination,
      travelDate,
      passengers,
      message,
    } = req.body;

    // Basic validation
    if (
      !name ||
      !phone ||
      !serviceType ||
      !destination ||
      !travelDate ||
      !passengers
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Save inquiry in database
    const inquiry = await Inquiry.create({
      name,
      phone,
      email,
      serviceType,
      from,
      destination,
      travelDate,
      passengers,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your inquiry submitted successfully!",
      data: inquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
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
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Contacted",
      "Confirmed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry status",
      });
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully",
      data: inquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};