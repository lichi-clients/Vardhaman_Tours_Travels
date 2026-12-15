
import { useState } from "react";
import { Search, CalendarDays, Users, Package, CheckCircle, Clock, XCircle } from "lucide-react";
import API from "../api/axios";

function CheckBookingStatus() {
  const [formData, setFormData] = useState({
    bookingCode: "",
    phone: "",
  });

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const response = await API.post("/bookings/check-status", {
        bookingCode: formData.bookingCode.trim().toUpperCase(),
        phone: formData.phone.trim(),
      });

      setBooking(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to find booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusDetails = (status) => {
    switch (status) {
      case "Confirmed":
        return {
          icon: <CheckCircle size={22} />,
          style: "bg-green-100 text-green-700",
          message: "Your booking has been confirmed!",
        };

      case "Rejected":
        return {
          icon: <XCircle size={22} />,
          style: "bg-red-100 text-red-700",
          message: "Your booking request was rejected.",
        };

      case "Cancelled":
        return {
          icon: <XCircle size={22} />,
          style: "bg-gray-100 text-gray-700",
          message: "This booking has been cancelled.",
        };

      default:
        return {
          icon: <Clock size={22} />,
          style: "bg-yellow-100 text-yellow-700",
          message: "Your booking is waiting for admin approval.",
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[3px] text-amber-600">
            Booking Assistance
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Check Your Booking Status
          </h1>

          <p className="mt-4 text-slate-500">
            Enter your Booking ID and registered phone number to check your
            booking details.
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Booking ID
              </label>

              <input
                type="text"
                name="bookingCode"
                value={formData.bookingCode}
                onChange={handleChange}
                placeholder="Example: VT123456789"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Registered Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your 10-digit phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-bold text-white transition hover:bg-amber-600 disabled:opacity-60"
            >
              <Search size={19} />
              {loading ? "Checking..." : "Check Booking Status"}
            </button>
          </form>
        </div>

        {booking && (
          <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="border-b p-6">
              <p className="text-sm text-slate-500">Booking ID</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {booking.bookingCode}
              </h2>
            </div>

            <div className="p-6">
              {(() => {
                const status = getStatusDetails(booking.status);

                return (
                  <div className={`flex items-center gap-3 rounded-xl p-4 ${status.style}`}>
                    {status.icon}
                    <div>
                      <p className="font-bold">{booking.status}</p>
                      <p className="mt-1 text-sm">{status.message}</p>
                    </div>
                  </div>
                );
              })()}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Package className="text-amber-500" />
                  <div>
                    <p className="text-xs text-slate-400">Package</p>
                    <p className="font-semibold">{booking.packageName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays className="text-amber-500" />
                  <div>
                    <p className="text-xs text-slate-400">Travel Date</p>
                    <p className="font-semibold">
                      {new Date(booking.travelDate).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users className="text-amber-500" />
                  <div>
                    <p className="text-xs text-slate-400">Travelers</p>
                    <p className="font-semibold">{booking.travelers}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Package Price</p>
                  <p className="font-semibold">
                    ₹{Number(booking.packagePrice).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              {booking.adminNote && (
                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700">
                    Message from Admin
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {booking.adminNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckBookingStatus;
