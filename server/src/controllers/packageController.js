
import Package from "../models/Package.js";

const packageCategories = [
  "General",
  "Adventure",
  "Beach",
  "Cultural",
  "Family",
  "Pilgrimage",
  "Wildlife",
];
const packageListFields = ["inclusions", "exclusions", "itinerary"];

const normalizePackageMetadata = (body) => {
  const metadata = {};

  if (body.category !== undefined) {
    if (
      typeof body.category !== "string" ||
      !packageCategories.includes(body.category.trim())
    ) {
      return { error: "Please select a valid package category." };
    }

    metadata.category = body.category.trim();
  }

  for (const field of packageListFields) {
    if (body[field] === undefined) {
      continue;
    }

    if (
      !Array.isArray(body[field]) ||
      body[field].length > 30 ||
      body[field].some(
        (item) =>
          typeof item !== "string" ||
          item.length > (field === "itinerary" ? 500 : 200)
      )
    ) {
      return {
        error: `${field} must be a list of up to 30 text items.`,
      };
    }

    metadata[field] = body[field]
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return { metadata };
};

// Create Package
export const createPackage = async (req, res) => {
  try {
    const {
      title,
      destination,
      description,
      price,
      duration,
      image,
    } = req.body;

    if (
      !title ||
      !destination ||
      !description ||
      price === undefined ||
      !duration
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const { metadata, error } = normalizePackageMetadata(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const newPackage = await Package.create({
      title,
      destination,
      description,
      price,
      duration,
      image,
      ...metadata,
    });

    res.status(201).json({
      success: true,
      message: "Package created successfully",
      data: newPackage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Packages
export const getAllPackages = async (req, res) => {
  try {
    const packages = await Package.find({
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Package
export const getSinglePackage = async (req, res) => {
  try {
    const packageData = await Package.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!packageData) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      data: packageData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Package
export const updatePackage = async (req, res) => {
  try {
    const { metadata, error } = normalizePackageMetadata(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      { ...req.body, ...metadata },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedPackage) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Package updated successfully",
      data: updatedPackage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Package
export const deletePackage = async (req, res) => {
  try {
    const deletedPackage = await Package.findByIdAndDelete(
      req.params.id
    );

    if (!deletedPackage) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Package deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Packages for Admin (Active + Hidden)
export const getAdminPackages = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

