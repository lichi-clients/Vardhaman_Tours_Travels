
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import API from "../api/axios";
import { useBusinessSettings } from "../context/BusinessSettingsContext";
import WhatsAppLink from "../components/WhatsAppLink";

const enquiryTypeByCategory = {
  flights: "Flight",
  hotels: "Hotel",
  trains: "Train",
  buses: "Bus",
  cabs: "Cab",
  activities: "Activity",
  visa: "Visa",
  other: "Other",
};
const serviceCategoryLabels = {
  flights: "Flights",
  hotels: "Hotels",
  trains: "Trains",
  buses: "Buses",
  cabs: "Cabs",
  activities: "Activities",
  visa: "Visa assistance",
  other: "Other",
};

function ServiceDetails() {
  const { id } = useParams();
  const { settings } = useBusinessSettings();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await API.get(`/services/${id}`);
        setService(response.data.data);
      } catch {
        setError("Service details could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center">Loading service...</div>;
  }

  if (error || !service) {
    return (
      <div className="py-20 text-center">
        <p role={error ? "alert" : undefined} className="text-slate-600">
          {error || "Service not found."}
        </p>
        <Link to="/services" className="mt-4 inline-block text-amber-800">
          Back to Services
        </Link>
      </div>
    );
  }

  const enquiryParams = new URLSearchParams({
    serviceType: enquiryTypeByCategory[service.category || "other"] || "Other",
    subject: `${service.title} enquiry`,
  });

  return (
    <section className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Link
          to="/services"
          className="mb-8 inline-flex items-center gap-2 text-slate-600 hover:text-amber-800"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>

        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
          {service.image ? (
            <img
              src={service.image}
              alt={service.title}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center bg-slate-100 text-sm text-slate-500">
              Service image not added
            </div>
          )}

          <div className="p-8 md:p-12">
            <p className="mb-3 font-semibold uppercase tracking-wider text-amber-700">
              Our Services
            </p>

            <h1 className="mb-5 text-3xl font-semibold text-slate-900 md:text-4xl">
              {service.title}
            </h1>

            <p className="mb-4 text-sm font-medium capitalize text-amber-800">
              {serviceCategoryLabels[service.category || "other"] || "Other"}
            </p>

            <p className="mb-8 leading-8 text-slate-600">
              {service.description}
            </p>

            <div className="mb-6 rounded-xl bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">
                {service.priceLabel || "Ask our team about pricing"}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Availability and arrangements are confirmed by the team. No
                live inventory or instant booking is provided on this page.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/contact?${enquiryParams.toString()}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
              >
                <MessageCircle size={18} />
                {service.bookingMode === "Booking Request"
                  ? "Request a booking"
                  : "Send an enquiry"}
              </Link>
              <WhatsAppLink
                number={settings?.whatsapp}
                message={`Hello, I would like to know more about ${service.title}.`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:border-amber-400 hover:text-amber-800"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetails;
