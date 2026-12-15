
import { useEffect, useState } from "react";
import {
  MapPin,
  ArrowUpRight,
  Package,
  IndianRupee,
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await API.get("/packages");

        setPackages(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } catch (error) {
        console.error("Unable to fetch packages:", error);
        setPackages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      {/* Hero Section */}
      <section className="bg-[#101c2c] px-6 py-24 text-center text-white lg:py-32">
        <p className="font-semibold uppercase tracking-[4px] text-amber-400">
          Discover Your Next Journey
        </p>

        <h1 className="mt-5 text-4xl font-bold md:text-6xl">
          Holiday Packages
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
          Explore beautiful destinations and find the perfect holiday
          package for your next memorable journey.
        </p>
      </section>

      {/* Packages Section */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Our Packages
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Find Your Perfect Getaway
            </h2>

            <p className="mt-4 text-slate-500">
              Choose from our specially curated travel packages.
            </p>
          </div>

          {loading ? (
            <p className="py-16 text-center text-slate-500">
              Loading packages...
            </p>
          ) : packages.length === 0 ? (
            <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
              <Package size={45} className="mx-auto text-amber-500" />

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                No Packages Available
              </h3>

              <p className="mt-2 text-slate-500">
                Please check back later for exciting travel offers.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((item) => (
                <div
                  key={item._id}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Package Image */}
                  <div className="relative h-60 overflow-hidden bg-slate-200">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package size={50} className="text-slate-400" />
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow">
                      {item.duration}
                    </div>
                  </div>

                  {/* Package Details */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-amber-600">
                      <MapPin size={16} />
                      {item.destination}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <div>
                        <p className="text-xs text-slate-400">
                          Starting from
                        </p>

                        <p className="mt-1 flex items-center text-xl font-bold text-slate-900">
                          <IndianRupee size={18} />
                          {Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <Link
                        to={`/packages/${item._id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-600"
                      >
                        View Details
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Packages;
