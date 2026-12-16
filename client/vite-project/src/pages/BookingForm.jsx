
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  User,
  Phone,
  Mail,
  CheckCircle,
} from "lucide-react";
import API from "../api/axios";

const MIN_TRAVEL_DATE = new Date(Date.now() + 86400000)
  .toISOString()
  .split("T")[0];

function BookingForm() {
  const { id } = useParams();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",
    travelDate: "",
    travelers: 1,
    message: "",
  });

  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await API.get(`/packages/${id}`);
        setPackageData(response.data.data);
      } catch (error) {
        console.error("Package fetch error:", error);
        setPackageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);

      const response = await API.post("/bookings", {
        packageId: id,
        ...formData,
        travelers: Number(formData.travelers),
      });

      setBookingResult(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Booking request failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-32 text-center">Loading...</div>;
  }

  if (!packageData) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Package Not Found</h2>
        <Link to="/packages" className="mt-4 inline-block text-amber-600">
          Back to Packages
        </Link>
      </div>
    );
  }

  if (bookingResult) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle size={30} aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Booking Request Submitted!
          </h1>

          <p className="mt-3 text-slate-600">
            Your booking request has been received. Our team will review it.
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-5 text-left">
            <p className="text-sm text-slate-500">Your Booking ID</p>
            <p className="mt-1 text-xl font-bold text-amber-600">
              {bookingResult.bookingCode}
            </p>

            <p className="mt-4 text-sm text-slate-500">Package</p>
            <p className="font-semibold">{bookingResult.packageName}</p>

            <p className="mt-4 text-sm text-slate-500">Status</p>
            <p className="font-semibold text-yellow-600">
              {bookingResult.status}
            </p>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            You can track the latest status anytime using your registered email and phone number.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/my-activity?tab=bookings"
              className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Track My Booking
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Explore More Packages
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          to={`/packages/${id}`}
          className="mb-8 inline-flex items-center gap-2 text-slate-600 hover:text-amber-600"
        >
          <ArrowLeft size={18} />
          Back to Package
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Selected Package */}
          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            {packageData.image && (
              <img
                src={packageData.image}
                alt={packageData.title}
                className="h-48 w-full rounded-xl object-cover"
              />
            )}

            <h2 className="mt-5 text-xl font-bold">
              {packageData.title}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <span>{packageData.destination}</span>
            </p>

            <p className="mt-3 text-sm text-slate-500">
              Duration: {packageData.duration}
            </p>

            <p className="mt-4 text-2xl font-bold text-amber-600">
              ₹{Number(packageData.price).toLocaleString("en-IN")}
            </p>
          </div>

          {/* Booking Form */}
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2 md:p-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Complete Your Booking
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Enter your details to submit a booking request.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {error && (
                <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Travel Date
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input
                      type="date"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      min={MIN_TRAVEL_DATE}
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    name="travelers"
                    min="1"
                    value={formData.travelers}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Special Requirements (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Any special requirements..."
                  className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-amber-500 px-6 py-4 font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Booking Request"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;
