import Booking from "../models/Booking.js";
import Inquiry from "../models/Inquiry.js";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const getCustomerActivity = async (req, res) => {
  const email =
    typeof req.query.email === "string"
      ? req.query.email.trim().toLowerCase()
      : "";
  const phone =
    typeof req.query.phone === "string" ? req.query.phone.trim() : "";

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid registered email address.",
    });
  }

  if (!/^\d{10}$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid 10-digit registered phone number.",
    });
  }

  try {
    const [bookings, inquiries] = await Promise.all([
      Booking.find({ email, phone })
        .select(
          "bookingCode packageName packageDuration packageId travelDate travelers status adminNote createdAt"
        )
        .populate("packageId", "image")
        .sort({ createdAt: -1 })
        .lean(),
      Inquiry.find({ email, phone })
        .select(
          "subject serviceType destination message status adminReply createdAt"
        )
        .sort({ createdAt: -1 })
        .lean(),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        bookings: bookings.map((booking) => ({
          bookingCode: booking.bookingCode,
          packageName: booking.packageName,
          packageDuration: booking.packageDuration,
          packageImage: booking.packageId?.image || "",
          travelDate: booking.travelDate,
          travelers: booking.travelers,
          status: booking.status,
          adminNote: booking.adminNote,
          createdAt: booking.createdAt,
        })),
        inquiries: inquiries.map((inquiry) => ({
          subject:
            inquiry.subject ||
            `${inquiry.serviceType} inquiry${inquiry.destination ? ` for ${inquiry.destination}` : ""}`,
          message: inquiry.message,
          status: inquiry.status,
          adminReply: inquiry.adminReply,
          createdAt: inquiry.createdAt,
        })),
      },
    });
  } catch (error) {
    console.error("Get Customer Activity Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load your activity. Please try again.",
    });
  }
};
