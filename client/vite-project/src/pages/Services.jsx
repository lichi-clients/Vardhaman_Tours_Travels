
import { useEffect, useState } from "react";
import {
  Plane,
  Hotel,
  Map,
  Car,
  Compass,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import API from "../api/axios";

const iconMap = {
  Plane,
  Hotel,
  Map,
  Car,
  Compass,
  Headphones,
};

const enquiryCategories = {
  flights: { label: "Flight", serviceType: "Flight" },
  hotels: { label: "Hotel", serviceType: "Hotel" },
  trains: { label: "Train", serviceType: "Train" },
  buses: { label: "Bus", serviceType: "Bus" },
  cabs: { label: "Cab", serviceType: "Cab" },
  activities: { label: "Activity", serviceType: "Activity" },
  visa: { label: "Visa", serviceType: "Visa" },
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

function Services() {
  const [searchParams] = useSearchParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const categorySlug = searchParams.get("category");
  const selectedCategory = enquiryCategories[categorySlug];
  const visibleServices = selectedCategory
    ? services.filter((service) => (service.category || "other") === categorySlug)
    : services;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await API.get("/services");

        setServices(
          Array.isArray(response.data.data)
            ? response.data.data
            : []
        );
      } catch {
        setError("Unable to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-center sm:py-32">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
            What We Offer
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-6xl">
            Our Travel Services
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Discover our travel services designed to make
            every journey comfortable, memorable and hassle-free.
          </p>
        </div>
      </section>

      {selectedCategory && (
        <section className="bg-amber-50 px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Looking for {selectedCategory.label.toLowerCase()} assistance?
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Send a request to our team. Availability and prices are confirmed
                by the team; this website does not show live inventory.
              </p>
            </div>
            <Link
              to={`/contact?serviceType=${encodeURIComponent(selectedCategory.serviceType)}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Request assistance
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
              Explore Our Services
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Everything You Need for Your Journey
            </h2>
          </div>

          {loading ? (
            <p className="py-16 text-center text-slate-500">
              Loading services...
            </p>
          ) : error ? (
            <p className="py-16 text-center text-red-500">
              {error}
            </p>
          ) : services.length === 0 || visibleServices.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 px-5 py-16 text-center">
              <Compass className="mx-auto text-amber-500" size={42} />

              <h3 className="mt-4 text-xl font-bold text-slate-800">
                {selectedCategory
                  ? `No ${selectedCategory.label.toLowerCase()} services published yet`
                  : "Services Coming Soon"}
              </h3>

              <p className="mt-2 text-slate-500">
                {selectedCategory
                  ? "You can still send a request to our team using the assistance option above."
                  : "We are working on bringing you the best travel services."}
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {visibleServices.map((service) => {
                const Icon = iconMap[service.icon] || Compass;

                return (
                  <div
                    key={service._id}
                    className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    {service.image && (
                      <div className="h-52 overflow-hidden bg-slate-100">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="p-7">
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Icon size={27} />
                      </div>

                      <h3 className="text-xl font-bold text-slate-900">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-800">
                        {serviceCategoryLabels[service.category || "other"] ||
                          serviceCategoryLabels.other}
                      </p>

                      <p className="mt-3 min-h-16 leading-7 text-slate-600">
                        {service.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
                        <span className="font-semibold text-slate-800">
                          {service.priceLabel || "Ask for pricing"}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {service.bookingMode === "Booking Request"
                            ? "Booking request"
                            : "Enquiry"}
                        </span>
                      </div>

                      <Link
                        to={`/services/${service._id}`}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800"
                      >
                        Explore Service
                        <ArrowRight
                          size={17}
                          className="transition group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Services;
