import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bus,
  CalendarDays,
  CarFront,
  Compass,
  Hotel,
  Plane,
  TrainFront,
  Users,
} from "lucide-react";

const travelOptions = [
  { label: "Flights", serviceType: "Flight", icon: Plane, needsOrigin: true },
  { label: "Hotels", serviceType: "Hotel", icon: Hotel, needsOrigin: false },
  { label: "Trains", serviceType: "Train", icon: TrainFront, needsOrigin: true },
  { label: "Buses", serviceType: "Bus", icon: Bus, needsOrigin: true },
  { label: "Cabs", serviceType: "Cab", icon: CarFront, needsOrigin: true },
  {
    label: "Holiday packages",
    serviceType: "Holiday Package",
    icon: Compass,
    needsOrigin: false,
  },
];

const today = new Date().toISOString().split("T")[0];
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10";

function TravelSearch() {
  const [activeOption, setActiveOption] = useState(travelOptions[0]);
  const [search, setSearch] = useState({
    from: "",
    destination: "",
    travelDate: "",
    passengers: "1",
  });
  const navigate = useNavigate();

  const handleChange = (event) => {
    setSearch((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({
      serviceType: activeOption.serviceType,
      destination: search.destination.trim(),
      travelDate: search.travelDate,
      passengers: search.passengers,
    });

    if (search.from.trim()) {
      params.set("from", search.from.trim());
    }

    navigate(`/contact?${params.toString()}`);
  };

  return (
    <section
      aria-labelledby="travel-search-title"
      className="relative z-20 mx-auto -mt-14 max-w-7xl px-4 pb-10 sm:px-6 lg:-mt-20 lg:px-8"
    >
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-950/10 sm:p-7">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            Start with a request
          </p>
          <h2
            id="travel-search-title"
            className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl"
          >
            What would you like to plan?
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Travel enquiry category"
          className="mb-5 flex gap-2 overflow-x-auto border-b border-slate-200 pb-3"
        >
          {travelOptions.map((option) => {
            const Icon = option.icon;
            const selected = activeOption.serviceType === option.serviceType;

            return (
              <button
                key={option.serviceType}
                id={`travel-tab-${option.serviceType.replace(/\s+/g, "-").toLowerCase()}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="travel-enquiry-panel"
                onClick={() => setActiveOption(option)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  selected
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                {option.label}
              </button>
            );
          })}
        </div>

        <form
          id="travel-enquiry-panel"
          role="tabpanel"
          aria-labelledby={`travel-tab-${activeOption.serviceType.replace(/\s+/g, "-").toLowerCase()}`}
          onSubmit={handleSubmit}
        >
          <div
            className={`grid gap-3 sm:grid-cols-2 ${
              activeOption.needsOrigin
                ? "lg:grid-cols-[1.1fr_1.1fr_1fr_0.7fr_auto]"
                : "lg:grid-cols-[1.4fr_1fr_0.7fr_auto]"
            }`}
          >
            {activeOption.needsOrigin && (
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Starting from
                </span>
                <input
                  className={inputClass}
                  name="from"
                  value={search.from}
                  onChange={handleChange}
                  placeholder="City or location"
                  autoComplete="address-level2"
                  required
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                {activeOption.serviceType === "Hotel"
                  ? "City or destination"
                  : "Going to"}
              </span>
              <input
                className={inputClass}
                name="destination"
                value={search.destination}
                onChange={handleChange}
                placeholder="Where would you like to go?"
                autoComplete="off"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                Travel date
              </span>
              <span className="relative block">
                <CalendarDays
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  className={`${inputClass} pl-9`}
                  type="date"
                  name="travelDate"
                  value={search.travelDate}
                  min={today}
                  onChange={handleChange}
                  required
                  aria-label="Travel date"
                />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                Travelers
              </span>
              <span className="relative block">
                <Users
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  className={`${inputClass} pl-9`}
                  type="number"
                  name="passengers"
                  min="1"
                  max="99"
                  value={search.passengers}
                  onChange={handleChange}
                  required
                  aria-label="Number of travelers"
                />
              </span>
            </label>
            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                Continue to enquiry
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          This opens an enquiry for our team. No live availability or fares are
          shown, and no booking is made until confirmed with you.
        </p>
      </div>
    </section>
  );
}

export default TravelSearch;
