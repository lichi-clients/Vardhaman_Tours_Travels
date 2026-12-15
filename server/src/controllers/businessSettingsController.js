
import BusinessSettings from "../models/BusinessSettings.js";

// Get Business Settings
export const getBusinessSettings = async (req, res) => {
  try {
    let settings = await BusinessSettings.findOne({ key: "main" });

    if (!settings) {
      settings = await BusinessSettings.create({ key: "main" });
    }

    res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Business Settings
export const updateBusinessSettings = async (req, res) => {
  try {
    const {
      businessName,
      phone,
      whatsapp,
      email,
      address,
      mapEmbedUrl,
      mapDirectionsUrl,
      openingHours,
      description,
      socialLinks,
    } = req.body;

    const settings = await BusinessSettings.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          businessName,
          phone,
          whatsapp,
          email,
          address,
          mapEmbedUrl,
          mapDirectionsUrl,
          openingHours,
          description,
          socialLinks,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Business settings updated successfully",
      data: settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
