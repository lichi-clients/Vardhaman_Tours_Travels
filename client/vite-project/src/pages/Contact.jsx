
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Clock,
  Navigation,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/axios";
import { useBusinessSettings } from "../context/BusinessSettingsContext";
import WhatsAppLink from "../components/WhatsAppLink";

const MIN_TRAVEL_DATE = new Date().toISOString().split("T")[0];

function Contact() {
  const { settings } = useBusinessSettings();
  const [searchParams] = useSearchParams();
  const serviceTypes = [
    "Holiday Package",
    "Flight",
    "Hotel",
    "Train",
    "Bus",
    "Cab",
    "Activity",
    "Visa",
  ];

  const [formData, setFormData] = useState(() => ({
    name: "",
    phone: "",
    email: "",
    subject: searchParams.get("subject") || "",
    serviceType: serviceTypes.includes(searchParams.get("serviceType"))
      ? searchParams.get("serviceType")
      : "Holiday Package",
    from: searchParams.get("from") || "",
    destination: searchParams.get("destination") || "",
    travelDate: searchParams.get("travelDate") || "",
    passengers: searchParams.get("passengers") || 1,
    message: "",
  }));

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // Business Settings
  const phone = settings?.phone
    ? settings.phone.replace(/[^\d+]/g, "")
    : "";

  const email = settings?.email || "";
  const address = settings?.address || "";
  const openingHours = settings?.openingHours || "";
const mapEmbedUrl = address
  ? `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
  : settings?.mapEmbedUrl || "";

const mapDirectionsUrl = address
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
  : settings?.mapDirectionsUrl || "";

  // Form Input Handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Inquiry
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await API.post("/inquiries", {
        ...formData,
        passengers: Number(formData.passengers),
      });

      if (response.data.success === false) {
        throw new Error(response.data.message || "Inquiry failed");
      }

      setStatus({
        type: "success",
        message: "Your travel inquiry has been submitted successfully!",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        subject: "",
        serviceType: "Holiday Package",
        from: "",
        destination: "",
        travelDate: "",
        passengers: 1,
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to submit inquiry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10";

  return (
    <>
      {/* Page Header */}
      <section className="bg-slate-950 px-6 py-16 text-center">
        <p className="text-sm font-bold uppercase tracking-[3px] text-amber-400">
          Let's Plan Your Journey
        </p>

        <h1 className="mt-5 text-4xl font-bold text-white md:text-6xl">
          Get In Touch
        </h1>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-300">
          Tell us about your travel plans. Our team will help
          you explore suitable travel options.
        </p>
      </section>

      {/* Contact Section */}
      <section className="bg-[#F5F6F8] px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Contact Information */}
          <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
            <p className="text-sm font-bold uppercase tracking-[2px] text-amber-400">
              Contact Information
            </p>

            <h2 className="mt-5 text-3xl font-bold">
              {settings?.businessName || "We'd Love To Hear From You"}
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Have a question or planning a trip? Send us
              your details and we'll get back to you.
            </p>

            <div className="mt-10 space-y-8">

              {/* Phone */}
              {phone && (
                <div className="flex gap-4">
                  <Phone className="shrink-0 text-amber-400" size={23} />

                  <div>
                    <p className="font-semibold">Phone</p>
                    <a
                      href={`tel:${phone}`}
                      className="mt-1 block text-sm text-slate-300 transition hover:text-amber-400"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Email */}
              {email && (
                <div className="flex gap-4">
                  <Mail className="shrink-0 text-amber-400" size={23} />

                  <div>
                    <p className="font-semibold">Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 block text-sm text-slate-300 transition hover:text-amber-400"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              )}

              {/* Address */}
              {address && (
                <div className="flex gap-4">
                  <MapPin className="shrink-0 text-amber-400" size={23} />

                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {address}
                    </p>
                  </div>
                </div>
              )}

              {/* Opening Hours */}
              {openingHours && (
                <div className="flex gap-4">
                  <Clock className="shrink-0 text-amber-400" size={23} />

                  <div>
                    <p className="font-semibold">Working Hours</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {openingHours}
                    </p>
                  </div>
                </div>
              )}

              {!phone && !email && !address && !openingHours && (
                <p className="text-sm text-slate-300">
                  Contact details will be updated soon.
                </p>
              )}
            </div>

            {/* WhatsApp Button */}
            <WhatsAppLink
              number={settings?.whatsapp}
              message={`Hello, I would like to know more about ${
                settings?.businessName || "your travel services"
              }.`}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#1FAF62] px-5 py-4 font-bold text-white transition hover:bg-[#168f4e]"
              iconSize={20}
            />
          </div>

          {/* Inquiry Form */}
          <div className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Send Your Travel Inquiry
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the details below. Use the same email and phone if you want to track this inquiry later.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    autoComplete="tel"
                    inputMode="numeric"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Inquiry Subject
                  </label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What can we help you plan?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Travel Service *
                  </label>
                  <select
                    required
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {serviceTypes.map((serviceType) => (
                      <option key={serviceType}>{serviceType}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Starting From
                  </label>
                  <input
                    name="from"
                    value={formData.from}
                    onChange={handleChange}
                    placeholder="Your city"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Destination *
                  </label>
                  <input
                    required
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="Where do you want to go?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Travel Date *
                  </label>
                  <input
                    required
                    type="date"
                    min={MIN_TRAVEL_DATE}
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Number of Passengers *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Additional Requirements
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us more about your travel plans..."
                  className={inputClass}
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`rounded-xl p-4 text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  <p>{status.message}</p>
                  {status.type === "success" && (
                    <Link
                      to="/my-activity?tab=inquiries"
                      className="mt-2 inline-flex font-semibold underline underline-offset-2"
                    >
                      Track your inquiry
                    </Link>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-amber-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? "Submitting..." : "Submit Inquiry"}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Google Map - Automatically Based on Admin Address */}
        {mapEmbedUrl && (
          <div className="mx-auto mt-12 max-w-7xl overflow-hidden rounded-3xl bg-white p-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Find Our Location
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {address}
                </p>
              </div>

              {mapDirectionsUrl && (
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                >
                  <Navigation size={17} />
                  Get Directions
                </a>
              )}
            </div>

            <iframe
              title="Business Location"
              src={mapEmbedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            />
          </div>
        )}
      </section>
    </>
  );
}

export default Contact;
