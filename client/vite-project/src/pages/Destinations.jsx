import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import API from "../api/axios";

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await API.get("/destinations");
        const data = Array.isArray(response.data.data) ? response.data.data : [];
        setDestinations(data.filter((destination) => destination.isActive !== false));
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Unable to load destinations. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-900 px-6 py-16 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
          Find your next escape
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Destinations
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
          Explore the places featured by our travel team and start planning a journey that suits you.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-2xl bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        ) : destinations.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <MapPin size={32} className="mx-auto text-amber-600" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              No destinations available yet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Please check back soon for destinations curated by our travel team.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {destination.image ? (
                    <img
                      src={destination.image}
                      alt={destination.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <MapPin size={32} className="text-slate-400" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  {destination.country && (
                    <p className="flex items-center gap-2 text-sm text-amber-700">
                      <MapPin size={15} aria-hidden="true" />
                      {destination.country}
                    </p>
                  )}
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    {destination.name}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {destination.description}
                  </p>
                  <Link
                    to={`/destinations/${destination._id}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900"
                  >
                    Explore destination <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Destinations;
