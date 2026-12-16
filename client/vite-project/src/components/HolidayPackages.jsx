
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";
import API from "../api/axios";

function HolidayPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
   

const fetchPackages = async () => {
  try {
    const response = await API.get("/packages");

    setPackages(response.data.data || []);
  } catch (err) {
    setError("Unable to load packages right now.");
    console.error(err);
  } finally {
    setLoading(false);
  }
};


    fetchPackages();
  }, []);

  return (
    <section className="bg-[#F5F6F8] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Handpicked Experiences
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Holiday Packages
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-500">
              Discover exciting destinations and find inspiration
              for your next memorable holiday.
            </p>
          </div>

          <Link
            to="/packages"
            className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-amber-600"
          >
            View All Packages
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {loading ? (
          <p className="py-12 text-center text-slate-500">
            Loading holiday packages...
          </p>
        ) : error ? (
          <p className="py-12 text-center text-red-600">{error}</p>
        ) : packages.length === 0 ? (
          <p className="rounded-2xl bg-white py-12 text-center text-slate-500">
            Holiday packages will be available soon.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 3).map((item) => (
              <div
                key={item._id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 bg-slate-100 text-sm text-slate-500">
                      <MapPin size={24} className="text-slate-400" aria-hidden="true" />
                      Package image not added
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-slate-900">
                    {item.duration}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="text-amber-500" />
                    {item.destination}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <div>
                      <p className="text-xs text-slate-400">Starting from</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <Link
                      to={`/packages/${item._id}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 text-slate-950 transition hover:bg-slate-950 hover:text-white"
                      aria-label={`View ${item.title} package`}
                    >
                      <ArrowUpRight size={21} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default HolidayPackages;
