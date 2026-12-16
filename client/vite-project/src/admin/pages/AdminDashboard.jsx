
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  MessageSquare,
  Clock,
  CheckCircle,
  ArrowRight,
  MapPin,
  BriefcaseBusiness,
  CalendarCheck,
} from "lucide-react";

import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";
import { useBusinessSettings } from "../../context/BusinessSettingsContext";

function AdminDashboard() {
  const navigate = useNavigate();
  const { settings } = useBusinessSettings();

  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [services, setServices] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("adminToken");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [
          packageRes,
          inquiryRes,
          destinationRes,
          serviceRes,
          bookingRes,
        ] = await Promise.all([
          API.get("/packages", config),
          API.get("/inquiries", config),
          API.get("/destinations", config),
          API.get("/services", config),
          API.get("/bookings/admin/all", config),
        ]);

        setPackages(Array.isArray(packageRes.data.data) ? packageRes.data.data : []);
        setInquiries(Array.isArray(inquiryRes.data.data) ? inquiryRes.data.data : []);
        setDestinations(
          Array.isArray(destinationRes.data.data) ? destinationRes.data.data : []
        );
        setServices(Array.isArray(serviceRes.data.data) ? serviceRes.data.data : []);
        setBookings(Array.isArray(bookingRes.data.data) ? bookingRes.data.data : []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pending = inquiries.filter(
    (item) => item.status === "Pending"
  ).length;

  const confirmed = inquiries.filter(
    (item) => item.status === "Confirmed"
  ).length;
  const pendingBookings = bookings.filter(
    (item) => item.status === "Pending"
  ).length;
  const confirmedBookings = bookings.filter(
    (item) => item.status === "Confirmed"
  ).length;

  const stats = [
    {
      title: "Total Packages",
      value: packages.length,
      icon: Package,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Destinations",
      value: destinations.length,
      icon: MapPin,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Services",
      value: services.length,
      icon: BriefcaseBusiness,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Total Inquiries",
      value: inquiries.length,
      icon: MessageSquare,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Pending Inquiries",
      value: pending,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Confirmed Inquiries",
      value: confirmed,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: CalendarCheck,
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      title: "Pending Bookings",
      value: pendingBookings,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings,
      icon: CheckCircle,
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  const recentInquiries = [...inquiries]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  const recentPackages = packages.slice(0, 4);

  const statusStyle = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Replied: "bg-violet-100 text-violet-700",
    Contacted: "bg-blue-100 text-blue-700",
    Confirmed: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Closed: "bg-slate-100 text-slate-700",
    Cancelled: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 pb-8 pt-24 sm:px-8 md:pt-8">
        <div className="mb-8">
          <p className="text-sm text-slate-500">Overview</p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Welcome to {settings?.businessName || "Vardhaman Tours & Travels"} management.
          </p>
        </div>

        {loading ? (
          <p className="text-slate-500">Loading dashboard...</p>
        ) : error ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        ) : (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500">
                          {stat.title}
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                          {stat.value}
                        </h2>
                      </div>

                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={25} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Inquiries */}
            <section className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Recent Inquiries
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Latest customer booking requests
                  </p>
                </div>

                <button
                  onClick={() => navigate("/admin/inquiries")}
                  className="flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700"
                >
                  View All <ArrowRight size={16} />
                </button>
              </div>

              {recentInquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-slate-500">
                  No customer inquiries available yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left">
                    <thead className="bg-slate-50 text-sm text-slate-500">
                      <tr>
                        <th className="px-5 py-4">Customer</th>
                        <th className="px-5 py-4">Destination</th>
                        <th className="px-5 py-4">Service</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {recentInquiries.map((item) => (
                        <tr key={item._id}>
                          <td className="px-5 py-4 font-semibold text-slate-800">
                            {item.name}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {item.destination || "Not specified"}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {item.serviceType}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                statusStyle[item.status] ||
                                "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Package Summary */}
            <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Holiday Packages
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Recently added travel packages
                  </p>
                </div>

                <button
                  onClick={() => navigate("/admin/packages")}
                  className="flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700"
                >
                  Manage Packages <ArrowRight size={16} />
                </button>
              </div>

              {recentPackages.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No holiday packages available yet.
                </p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {recentPackages.map((item) => (
                    <div
                      key={item._id}
                      className="overflow-hidden rounded-xl border border-slate-100"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-40 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-40 items-center justify-center bg-slate-100 text-sm text-slate-500">
                          Package image not added
                        </div>
                      )}

                      <div className="p-4">
                        <h3 className="font-semibold text-slate-900">
                          {item.title}
                        </h3>

                        <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                          <MapPin size={15} />
                          {item.destination}
                        </p>

                        <p className="mt-3 font-bold text-amber-600">
                          ₹{Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
