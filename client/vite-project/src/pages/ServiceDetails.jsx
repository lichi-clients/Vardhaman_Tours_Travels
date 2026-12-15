
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import API from "../api/axios";

function ServiceDetails() {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await API.get(`/services/${id}`);
        setService(response.data.data);
      } catch (err) {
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
        <p className="text-red-500">{error || "Service not found."}</p>
        <Link to="/services" className="mt-4 inline-block text-blue-600">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Link
          to="/services"
          className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Services
        </Link>

        <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">
          {service.image && (
            <img
              src={service.image}
              alt={service.title}
              className="h-80 w-full object-cover md:h-full"
            />
          )}

          <div className="p-8 md:p-12">
            <p className="mb-3 font-semibold uppercase tracking-wider text-orange-600">
              Our Services
            </p>

            <h1 className="mb-5 text-3xl font-bold text-gray-900 md:text-4xl">
              {service.title}
            </h1>

            <p className="mb-8 leading-8 text-gray-600">
              {service.description}
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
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

export default ServiceDetails;
