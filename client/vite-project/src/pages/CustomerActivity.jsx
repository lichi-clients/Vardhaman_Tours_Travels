import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  RefreshCw,
  Users,
} from "lucide-react";
import API from "../api/axios";

const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const normalizeStatus = (status) => {
  if (status === "Contacted") {
    return "In Progress";
  }
  if (status === "Cancelled") {
    return "Closed";
  }
  return status || "Pending";
};

const statusClassNames = {
  Pending: "bg-amber-50 text-amber-800 ring-amber-200",
  "In Progress": "bg-blue-50 text-blue-800 ring-blue-200",
  Replied: "bg-violet-50 text-violet-800 ring-violet-200",
  Confirmed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-800 ring-rose-200",
  Closed: "bg-slate-100 text-slate-700 ring-slate-200",
};

function StatusBadge({ status }) {
  const normalizedStatus = normalizeStatus(status);

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusClassNames[normalizedStatus] || statusClassNames.Pending
      }`}
    >
      {normalizedStatus}
    </span>
  );
}

function CustomerActivity() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab =
    searchParams.get("tab") === "inquiries" ? "inquiries" : "bookings"
  const [credentials, setCredentials] = useState({ email: "", phone: "" });
  const [lastLookup, setLastLookup] = useState(null);
  const [activity, setActivity] = useState({ bookings: [], inquiries: [] });
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchActivity = async (lookup) => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/customer-activity", {
        params: lookup,
      });

      setActivity({
        bookings: Array.isArray(response.data.data?.bookings)
          ? response.data.data.bookings
          : [],
        inquiries: Array.isArray(response.data.data?.inquiries)
          ? response.data.data.inquiries
          : [],
      });
      setLastLookup(lookup);
      setHasSearched(true);
    } catch (requestError) {
      setActivity({ bookings: [], inquiries: [] });
      setHasSearched(false);
      setError(
        requestError.response?.data?.message ||
          "Unable to load activity. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setActivity({ bookings: [], inquiries: [] });
    setHasSearched(false);

    const lookup = {
      email: credentials.email.trim().toLowerCase(),
      phone: credentials.phone.trim(),
    };

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lookup.email)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(lookup.phone)) {
      setError("Enter the registered 10-digit phone number.");
      return;
    }

    fetchActivity(lookup);
  };

  const handleTabChange = (tab) => {
    setSearchParams({ tab });
  };

  const records = activeTab === "bookings" ? activity.bookings : activity.inquiries;

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Your travel activity
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            My Activity
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Enter the email address and phone number you used when submitting your request. Both details must match.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-9 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Registered email address
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={(event) =>
                  setCredentials((previous) => ({
                    ...previous,
                    email: event.target.value,
                  }))
                }
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Registered phone number
              <input
                type="tel"
                name="phone"
                value={credentials.phone}
                onChange={(event) =>
                  setCredentials((previous) => ({
                    ...previous,
                    phone: event.target.value,
                  }))
                }
                autoComplete="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                placeholder="10-digit number"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              />
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Searching..." : "Find my activity"}
            </button>
            {hasSearched && lastLookup && (
              <button
                type="button"
                onClick={() => fetchActivity(lastLookup)}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw size={16} aria-hidden="true" />
                Refresh
              </button>
            )}
            <p className="text-xs text-slate-500">
              No account or booking reference is needed.
            </p>
          </div>
        </form>

        {hasSearched && (
          <section className="mt-8">
            <div role="tablist" className="flex flex-wrap gap-2 border-b border-slate-200">
              {[
                ["bookings", "My Bookings"],
                ["inquiries", "My Inquiries"],
              ].map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls="activity-results"
                  onClick={() => handleTabChange(tab)}
                  className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "border-amber-500 text-slate-900"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div id="activity-results" role="tabpanel">
            {loading ? (
              <p className="py-12 text-center text-sm text-slate-500">
                Refreshing your activity...
              </p>
            ) : records.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
                <h2 className="text-lg font-semibold text-slate-900">
                  No matching {activeTab === "bookings" ? "bookings" : "inquiries"} found
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Check that you entered the same email address and phone number used for your request.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {activeTab === "bookings" &&
                  activity.bookings.map((booking) => (
                    <article
                      key={booking.bookingCode}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                    >
                      <div
                        className={`grid ${
                          booking.packageImage ? "sm:grid-cols-[200px_1fr]" : ""
                        }`}
                      >
                        {booking.packageImage && (
                          <img
                            src={booking.packageImage}
                            alt={booking.packageName}
                            loading="lazy"
                            className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto"
                          />
                        )}
                        <div className="min-w-0 p-5 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Booking reference
                              </p>
                              <h2 className="mt-1 break-all text-lg font-semibold text-slate-900">
                                {booking.bookingCode}
                              </h2>
                              <p className="mt-1 text-sm text-slate-600">
                                {booking.packageName}
                              </p>
                            </div>
                            <StatusBadge status={booking.status} />
                          </div>
                          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                            <p className="flex items-center gap-2 text-slate-600">
                              <CalendarDays size={16} className="text-amber-700" aria-hidden="true" />
                              Travel: {formatDate(booking.travelDate)}
                            </p>
                            <p className="flex items-center gap-2 text-slate-600">
                              <Users size={16} className="text-amber-700" aria-hidden="true" />
                              {booking.travelers} traveler{booking.travelers === 1 ? "" : "s"}
                            </p>
                            <p className="flex items-center gap-2 text-slate-600">
                              <Clock3 size={16} className="text-amber-700" aria-hidden="true" />
                              Requested: {formatDate(booking.createdAt)}
                            </p>
                            {booking.packageDuration && (
                              <p className="text-slate-600">
                                Duration: {booking.packageDuration}
                              </p>
                            )}
                          </div>
                          {booking.adminNote && (
                            <div className="mt-5 rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Note from our team
                              </p>
                              <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                                {booking.adminNote}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}

                {activeTab === "inquiries" &&
                  activity.inquiries.map((inquiry, index) => (
                    <article
                      key={`${inquiry.createdAt}-${index}`}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Inquiry
                          </p>
                          <h2 className="mt-1 text-lg font-semibold text-slate-900">
                            {inquiry.subject}
                          </h2>
                        </div>
                        <StatusBadge status={inquiry.status} />
                      </div>
                      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                        {inquiry.message || "No additional message was included."}
                      </p>
                      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                        <Clock3 size={15} aria-hidden="true" />
                        Submitted: {formatDate(inquiry.createdAt)}
                      </p>
                      {inquiry.adminReply && (
                        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                            Reply from our team
                          </p>
                          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                            {inquiry.adminReply}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
              </div>
            )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default CustomerActivity;
