
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  IndianRupee,
  ArrowLeft,
  Check,
  X,
} from "lucide-react";
import API from "../api/axios";
import { useBusinessSettings } from "../context/BusinessSettingsContext";
import WhatsAppLink from "../components/WhatsAppLink";

function PackageDetails() {
  const { id } = useParams();
  const { settings } = useBusinessSettings();

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await API.get(`/packages/${id}`);
        setPackageData(response.data.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Package details could not be loaded. Please try again."
        );
        setPackageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading) {
    return (
      <div className="py-32 text-center text-slate-500">
        Loading package details...
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          {error ? "Unable to load package" : "Package Not Found"}
        </h2>
        {error && <p role="alert" className="mt-3 text-slate-600">{error}</p>}
        <Link to="/packages" className="mt-5 inline-block text-amber-600">
          Back to Packages
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/packages"
          className="mb-8 inline-flex items-center gap-2 text-slate-600 hover:text-amber-600"
        >
          <ArrowLeft size={18} />
          Back to Packages
        </Link>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">
          <div className="aspect-[4/3] bg-slate-100 md:aspect-auto md:min-h-[420px]">
            {packageData.image ? (
              <img
                src={packageData.image}
                alt={packageData.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                Package image coming soon
              </div>
            )}
          </div>

          <div className="p-8 md:p-12">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-600">
              <MapPin size={17} />
              {packageData.destination}
            </p>

            <span className="mt-4 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              {packageData.category || "General"}
            </span>

            <h1 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              {packageData.title}
            </h1>

            <p className="mt-6 leading-8 text-slate-600">
              {packageData.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-slate-700">
                <Clock className="text-amber-500" />
                {packageData.duration}
              </div>

              <div className="flex items-center gap-1 text-xl font-bold">
                <IndianRupee className="text-amber-500" size={20} />
                {Number(packageData.price).toLocaleString("en-IN")}
              </div>
            </div>

            {Array.isArray(packageData.itinerary) &&
              packageData.itinerary.length > 0 && (
                <section className="mt-8 border-t border-slate-100 pt-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Itinerary
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {packageData.itinerary.map((item, index) => (
                      <li
                        key={`${index}-${item}`}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
                          {index + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              {Array.isArray(packageData.inclusions) &&
                packageData.inclusions.length > 0 && (
                  <section>
                    <h2 className="text-base font-semibold text-slate-900">
                      Included
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {packageData.inclusions.map((item, index) => (
                        <li
                          key={`${index}-${item}`}
                          className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                        >
                          <Check
                            size={16}
                            className="mt-1 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              {Array.isArray(packageData.exclusions) &&
                packageData.exclusions.length > 0 && (
                  <section>
                    <h2 className="text-base font-semibold text-slate-900">
                      Not included
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {packageData.exclusions.map((item, index) => (
                        <li
                          key={`${index}-${item}`}
                          className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                        >
                          <X
                            size={16}
                            className="mt-1 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
            </div>

            <div className="mt-10 flex flex-col gap-3">
              <Link
                to={`/packages/${packageData._id}/book`}
                className="inline-flex w-full items-center justify-center rounded-xl bg-amber-500 px-6 py-4 font-semibold text-slate-950 transition hover:bg-amber-400"
              >
                Book Now
              </Link>
              <WhatsAppLink
                number={settings?.whatsapp}
                message={`Hello, I am interested in the ${packageData.title} package.`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:border-amber-400 hover:text-amber-800"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageDetails;
