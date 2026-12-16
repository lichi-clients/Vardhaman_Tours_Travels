
import { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  Eye,
  X,
  Search,
} from "lucide-react";

import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";

const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  },
});

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [adminNote, setAdminNote] = useState("");
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/bookings/admin/all",
        getConfig()
      );

      setBookings(response.data.data || []);
    } catch (error) {
      console.error("Fetch bookings error:", error);
      setError(
        error.response?.data?.message || "Failed to fetch bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (status) => {
    if (!selectedBooking) return;

    try {
      setUpdating(true);
      setError("");
      setMessage("");

      await API.put(
        `/bookings/admin/${selectedBooking._id}/status`,
        {
          status,
          adminNote,
        },
        getConfig()
      );

      setMessage(`Booking ${status.toLowerCase()} successfully.`);

      setSelectedBooking(null);
      setAdminNote("");

      await fetchBookings();
    } catch (error) {
      console.error("Update booking error:", error);
      setError(
        error.response?.data?.message || "Failed to update booking."
      );
    } finally {
      setUpdating(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      case "Cancelled":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const query = searchTerm.trim().toLowerCase();
    return (
      !query ||
      [booking.bookingCode, booking.customerName, booking.phone, booking.packageName]
        .some((value) => String(value || "").toLowerCase().includes(query))
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Bookings Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage customer travel booking requests.
          </p>
        </div>

        {message && (
          <p role="status" className="mb-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <label className="mb-6 flex max-w-xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <Search size={18} className="text-slate-400" aria-hidden="true" />
          <span className="sr-only">Search bookings</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search reference, customer, phone or package"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <h2 className="mt-2 text-2xl font-bold">
              {bookings.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Bookings</p>
            <h2 className="mt-2 text-2xl font-bold text-yellow-600">
              {bookings.filter((b) => b.status === "Pending").length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Confirmed Bookings</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {bookings.filter((b) => b.status === "Confirmed").length}
            </h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <h2 className="font-semibold text-gray-800">
              All Bookings
            </h2>

            <button
              onClick={fetchBookings}
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="p-8 text-center text-gray-500">
              Loading bookings...
            </p>
          ) : error ? (
            <p role="alert" className="p-8 text-center text-red-700">
              {error}
            </p>
          ) : filteredBookings.length === 0 ? (
            <p className="p-8 text-center text-gray-500">
              {bookings.length === 0
                ? "No bookings found."
                : "No bookings match your search."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="p-4">Booking ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Package</th>
                    <th className="p-4">Travel Date</th>
                    <th className="p-4">Travelers</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {filteredBookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-gray-50">
                      <td className="p-4 font-medium">
                        {booking.bookingCode}
                      </td>

                      <td className="p-4">
                        <p className="font-medium">
                          {booking.customerName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {booking.phone}
                        </p>
                      </td>

                      <td className="p-4">
                        {booking.packageName}
                      </td>

                      <td className="p-4">
                        {new Date(
                          booking.travelDate
                        ).toLocaleDateString("en-IN")}
                      </td>

                      <td className="p-4">
                        {booking.travelers}
                      </td>

                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => {
                            setSelectedBooking(booking);
                            setAdminNote(booking.adminNote || "");
                          }}
                          className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-blue-700 hover:bg-blue-100"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Booking Details
              </h2>

              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p>
                <strong>Booking ID:</strong>{" "}
                {selectedBooking.bookingCode}
              </p>

              <p>
                <strong>Customer:</strong>{" "}
                {selectedBooking.customerName}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {selectedBooking.phone}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {selectedBooking.email}
              </p>

              <p>
                <strong>Package:</strong>{" "}
                {selectedBooking.packageName}
              </p>

              <p>
                <strong>Price:</strong> ₹
                {selectedBooking.packagePrice}
              </p>

              <p>
                <strong>Travel Date:</strong>{" "}
                {new Date(
                  selectedBooking.travelDate
                ).toLocaleDateString("en-IN")}
              </p>

              <p>
                <strong>Travelers:</strong>{" "}
                {selectedBooking.travelers}
              </p>

              <p>
                <strong>Customer Message:</strong>{" "}
                {selectedBooking.message || "No message"}
              </p>

              <p>
                <strong>Current Status:</strong>{" "}
                {selectedBooking.status}
              </p>
            </div>

            {selectedBooking.status === "Pending" && (
              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium">
                  Admin Note
                </label>

                <textarea
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  rows="3"
                  placeholder="Enter confirmation or rejection note..."
                  className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
                />

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => updateStatus("Confirmed")}
                    disabled={updating}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <CheckCircle size={18} />
                    Confirm
                  </button>

                  <button
                    onClick={() => updateStatus("Rejected")}
                    disabled={updating}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBookings;
