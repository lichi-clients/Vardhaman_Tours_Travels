
import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function DestinationsSection() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await API.get("/destinations");

        if (response.data.success) {
          const activeDestinations = (response.data.data || []).filter(
            (destination) => destination.isActive !== false
          );

          setDestinations(activeDestinations);
        }
      } catch (error) {
        console.error("Destinations Error:", error);
        setError("Unable to load destinations. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  return (
    <section className="bg-white px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
            Explore The World
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Popular Destinations
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
            Find inspiration for your next adventure and explore
            destinations worth remembering.
          </p>
          <Link
            to="/destinations"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900"
          >
            View all destinations <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[360px] animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="py-12 text-center text-red-500">{error}</p>
        )}

        {!loading && !error && destinations.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
           {destinations.slice(0, 3).map((destination) => (
              <div
                key={destination._id}
                className="group relative h-[360px] overflow-hidden rounded-2xl bg-slate-900"
              >
                {destination.image ? (
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                    <MapPin size={32} className="text-slate-500" aria-hidden="true" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="mb-3 flex items-center gap-2 text-sm text-amber-300">
                    <MapPin size={16} />
                    {destination.country}
                  </div>

                  <h3 className="text-3xl font-bold text-white">
                    {destination.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-200">
                    {destination.description}
                  </p>

                  <Link
                    to={`/destinations/${destination._id}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-white"
                  >
                    Explore Destination
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && destinations.length === 0 && (
          <div className="py-12 text-center">
            <MapPin size={40} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              Destinations Coming Soon
            </h3>

            <p className="mt-2 text-slate-500">
              Our popular travel destinations will be updated soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default DestinationsSection;
