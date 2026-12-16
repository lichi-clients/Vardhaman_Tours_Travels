
import { useEffect, useState } from "react";
import { Eye, X, MessageSquare, RefreshCw, Search } from "lucide-react";
import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";

const normalizeInquiryStatus = (status) => {
  if (status === "Contacted") {
    return "In Progress";
  }
  if (status === "Cancelled") {
    return "Closed";
  }
  return status;
};

function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [filter, setFilter] = useState("All");
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
    },
  });

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/inquiries", getConfig());

      setInquiries(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load inquiries."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateInquiry = async () => {
    if (!selectedInquiry) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      await API.put(
        `/inquiries/${selectedInquiry._id}`,
        {
          status: selectedInquiry.status,
          adminReply: selectedInquiry.adminReply || "",
        },
        getConfig()
      );

      await fetchInquiries();
      setSelectedInquiry(null);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update inquiry."
      );
    } finally {
      setSaving(false);
    }
  };

  const query = searchTerm.trim().toLowerCase();
  const filteredInquiries = inquiries.filter((item) => {
    const matchesStatus =
      filter === "All" || normalizeInquiryStatus(item.status) === filter;
    const matchesSearch =
      !query ||
      [
        item.name,
        item.email,
        item.phone,
        item.subject,
        item.destination,
        item.serviceType,
      ].some((value) => String(value || "").toLowerCase().includes(query));

    return matchesStatus && matchesSearch;
  });

  const statusStyle = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Replied: "bg-violet-100 text-violet-700",
    Confirmed: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Closed: "bg-slate-100 text-slate-700",
  };

  const inquiryStatuses = [
    "Pending",
    "In Progress",
    "Replied",
    "Confirmed",
    "Rejected",
    "Closed",
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

     <main className="min-w-0 flex-1 px-4 pb-8 pt-24 sm:px-8 md:pt-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Management</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Customer Inquiries
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              View and manage customer booking inquiries.
            </p>
          </div>

          <button
            onClick={fetchInquiries}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          {["All", ...inquiryStatuses].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === status
                    ? "bg-amber-500 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-200"
                }`}
              >
                {status}
              </button>
            )
          )}
        </div>

        <label className="mb-6 flex max-w-xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <Search size={18} className="text-slate-400" aria-hidden="true" />
          <span className="sr-only">Search inquiries</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search customer, contact, subject or destination"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <MessageSquare size={20} className="text-amber-500" />
              Inquiries ({filteredInquiries.length})
            </div>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-500">
              Loading inquiries...
            </p>
          ) : error ? (
            <p role="alert" className="p-8 text-center text-red-700">
              {error}
            </p>
          ) : filteredInquiries.length === 0 ? (
            <p className="p-8 text-center text-slate-500">
              No inquiries found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Destination</th>
                    <th className="px-5 py-4">Travel Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredInquiries.map((item) => (
                    <tr key={item._id}>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.phone}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.serviceType}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.destination}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.travelDate
                          ? new Date(item.travelDate).toLocaleDateString("en-IN")
                          : "Not specified"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyle[item.status] ||
                            statusStyle[normalizeInquiryStatus(item.status)] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {normalizeInquiryStatus(item.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() =>
                            setSelectedInquiry({
                              ...item,
                              status: normalizeInquiryStatus(item.status),
                              adminReply: item.adminReply || "",
                            })
                          }
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Inquiry Details
                </h2>

                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  ["Name", selectedInquiry.name],
                  ["Phone", selectedInquiry.phone],
                  ["Email", selectedInquiry.email],
                  ["Service", selectedInquiry.serviceType],
                  ["From", selectedInquiry.from],
                  ["Destination", selectedInquiry.destination],
                  ["Travel Date", selectedInquiry.travelDate
                    ? new Date(selectedInquiry.travelDate).toLocaleDateString("en-IN")
                    : "Not specified"],
                  ["Passengers", selectedInquiry.passengers],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-1 break-words font-medium text-slate-800">
                      {value || "Not provided"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-xs text-slate-500">Message</p>
                <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                  {selectedInquiry.message || "No message provided."}
                </p>
              </div>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Update Inquiry Status
                </label>

                <select
                  value={selectedInquiry.status}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedInquiry._id,
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Replied">Replied</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Reply to customer
                </label>
                <textarea
                  value={selectedInquiry.adminReply}
                  onChange={(event) =>
                    setSelectedInquiry((previous) => ({
                      ...previous,
                      adminReply: event.target.value,
                    }))
                  }
                  maxLength={2000}
                  rows={4}
                  placeholder="Write an update the customer can see in My Inquiry."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={handleUpdateInquiry}
                disabled={saving}
                className="mt-5 w-full rounded-xl bg-amber-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save inquiry update"}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminInquiries;
