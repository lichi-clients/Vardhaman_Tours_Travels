
import { useEffect, useState } from "react";
import {
  Plane,
  TrainFront,
  Bus,
  Palmtree,
  ArrowUpRight,
  Hotel,
  Map,
  Car,
  Compass,
  Headphones,
} from "lucide-react";

import { Link } from "react-router-dom";
import API from "../api/axios";

const iconMap = {
  Plane,
  TrainFront,
  Bus,
  Palmtree,
  Hotel,
  Map,
  Car,
  Compass,
  Headphones,
};

function ServicesSection() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await API.get("/services");

        setServices(
          Array.isArray(response.data.data) ? response.data.data : []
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
    <section className="bg-[#F5F6F8] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Travel Made Simple
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Explore Our Services
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              Everything you need to plan your next journey,
              brought together in one place.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-semibold text-slate-900 transition hover:text-amber-600"
          >
            Get in Touch
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-slate-500">
            Loading services...
          </p>
        ) : error ? (
          <p role="alert" className="py-10 text-center text-red-700">
            {error}
          </p>
        ) : services.length === 0 ? (
          <p className="py-10 text-center text-slate-500">
            No services available right now.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
           {services.slice(0, 4).map((service, index) => {
              const Icon = iconMap[service.icon] || Compass;

              return (
                <div
                  key={service._id}
                  className="group rounded-2xl border border-slate-200/70 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-slate-950">
                      <Icon size={28} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <Link
                    to={`/services/${service._id}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-amber-600"
                  >
                    Explore Service
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesSection;
