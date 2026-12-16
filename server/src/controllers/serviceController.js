
import Service from "../models/Service.js";

const serviceCategories = [
  "flights",
  "hotels",
  "trains",
  "buses",
  "cabs",
  "activities",
  "visa",
  "other",
];
const bookingModes = ["Enquiry", "Booking Request"];

const normalizeServiceMetadata = (body) => {
  const metadata = {};

  if (body.category !== undefined) {
    if (
      typeof body.category !== "string" ||
      !serviceCategories.includes(body.category.trim())
    ) {
      return { error: "Please select a valid service category." };
    }
    metadata.category = body.category.trim();
  }

  if (body.priceLabel !== undefined) {
    if (
      typeof body.priceLabel !== "string" ||
      body.priceLabel.trim().length > 120
    ) {
      return { error: "Price label must be 120 characters or fewer." };
    }
    metadata.priceLabel = body.priceLabel.trim();
  }

  if (body.bookingMode !== undefined) {
    if (
      typeof body.bookingMode !== "string" ||
      !bookingModes.includes(body.bookingMode)
    ) {
      return { error: "Please select a valid service booking mode." };
    }
    metadata.bookingMode = body.bookingMode;
  }

  if (body.displayOrder !== undefined) {
    if (
      typeof body.displayOrder === "string" &&
      body.displayOrder.trim() === ""
    ) {
      return { error: "Display order must be a whole number from 0 to 999." };
    }
    const displayOrder = Number(body.displayOrder);
    if (!Number.isInteger(displayOrder) || displayOrder < 0 || displayOrder > 999) {
      return { error: "Display order must be a whole number from 0 to 999." };
    }
    metadata.displayOrder = displayOrder;
  }

  return { metadata };
};

// Get All Active Services (Public Website)
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({
      isActive: { $ne: false },
    }).sort({ displayOrder: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Services (Admin - Active + Hidden)
export const getAdminServices = async (req, res) => {
  try {
    const services = await Service.find().sort({
      displayOrder: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Service
export const getSingleService = async (req, res) => {
  try {
    const service = await Service.findOne({
      _id: req.params.id,
      isActive: { $ne: false },
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Service
export const createService = async (req, res) => {
  try {
    const { title, description, icon, image } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const { metadata, error } = normalizeServiceMetadata(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const service = await Service.create({
      title,
      description,
      icon,
      image,
      ...metadata,
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Service
export const updateService = async (req, res) => {
  try {
    const { metadata, error } = normalizeServiceMetadata(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { ...req.body, ...metadata },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Service
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
