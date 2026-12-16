
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, MessageCircle } from "lucide-react";
import API from "../api/axios";

function DestinationDetails() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await API.get(`/destinations/${id}`);
        setDestination(response.data.data);
      } catch {
        setError("Destination details could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center">Loading destination...</div>;
  }

  if (error || !destination) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-500">{error || "Destination not found."}</p>
        <Link to="/" className="mt-4 inline-block text-amber-600">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-slate-600 hover:text-amber-600"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
          {destination.image ? (
            <img
              src={destination.image}
              alt={destination.name}
              className="h-[300px] w-full object-cover sm:h-[380px] md:h-[480px]"
            />
          ) : (
            <div className="flex h-[300px] items-center justify-center bg-slate-100 text-sm text-slate-500 sm:h-[380px] md:h-[480px]">
              Destination image not added
            </div>
          )}

          <div className="p-8 md:p-12">
            <div className="mb-4 flex items-center gap-2 font-semibold text-amber-600">
              <MapPin size={19} />
              {destination.country}
            </div>

            <h1 className="mb-6 text-3xl font-bold text-slate-900 md:text-5xl">
              {destination.name}
            </h1>

            <p className="max-w-3xl leading-8 text-slate-600">
              {destination.description}
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
            >
              <MessageCircle size={18} />
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DestinationDetails;
