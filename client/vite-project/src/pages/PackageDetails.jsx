
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Clock, IndianRupee, ArrowLeft } from "lucide-react";
import API from "../api/axios";

function PackageDetails() {
  const { id } = useParams();

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await API.get(`/packages/${id}`);
        setPackageData(response.data.data);
      } catch (error) {
        console.error("Package details error:", error);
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
        <h2 className="text-2xl font-bold">Package Not Found</h2>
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
          <div className="min-h-[300px] bg-slate-200">
            {packageData.image && (
              <img
                src={packageData.image}
                alt={packageData.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="p-8 md:p-12">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-600">
              <MapPin size={17} />
              {packageData.destination}
            </p>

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

            <Link
              to={`/packages/${packageData._id}/book`}
              className="mt-10 inline-flex w-full items-center justify-center rounded-xl bg-amber-500 px-6 py-4 font-bold text-white transition hover:bg-amber-600"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageDetails;
