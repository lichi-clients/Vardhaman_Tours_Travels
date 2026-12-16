
import { useEffect, useState } from "react";
import {
  MapPin,
  ArrowUpRight,
  Package,
  IndianRupee,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("recommended");

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await API.get("/packages");

        setPackages(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load packages. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const categories = [
    ...new Set(packages.map((item) => item.category || "General")),
  ].sort();
  const visiblePackages = packages
    .filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        (item.category || "General") === selectedCategory;
      const searchText = `${item.title} ${item.destination} ${item.description}`.toLowerCase();

      return (
        matchesCategory && searchText.includes(searchTerm.trim().toLowerCase())
      );
    })
    .sort((first, second) => {
      if (sortOrder === "price-asc") {
        return Number(first.price) - Number(second.price);
      }
      if (sortOrder === "price-desc") {
        return Number(second.price) - Number(first.price);
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      {/* Hero Section */}
      <section className="bg-[#101c2c] px-6 py-24 text-center text-white lg:py-32">
        <p className="font-semibold uppercase tracking-[4px] text-amber-400">
          Discover Your Next Journey
        </p>

        <h1 className="mt-5 text-4xl font-bold md:text-6xl">
          Holiday Packages
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
          Explore beautiful destinations and find the perfect holiday
          package for your next memorable journey.
        </p>
      </section>

      {/* Packages Section */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Our Packages
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Find Your Perfect Getaway
            </h2>

            <p className="mt-4 text-slate-500">
              Choose from our specially curated travel packages.
            </p>
          </div>

          {!loading && !error && packages.length > 0 && (
            <div className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_0.7fr_0.7fr]">
              <label className="relative block">
                <span className="sr-only">Search packages or destinations</span>
                <Search
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search packages or destinations"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
                />
              </label>
              <label>
                <span className="sr-only">Filter by category</span>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-amber-500"
                >
                  <option value="All">All categories</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="relative">
                <span className="sr-only">Sort packages</span>
                <SlidersHorizontal
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-amber-500"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                </select>
              </label>
            </div>
          )}

          {loading ? (
            <p className="py-16 text-center text-slate-500">
              Loading packages...
            </p>
          ) : error ? (
            <p role="alert" className="rounded-2xl bg-red-50 p-6 text-center text-red-700">
              {error}
            </p>
          ) : packages.length === 0 ? (
            <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
              <Package size={45} className="mx-auto text-amber-500" />

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                No Packages Available
              </h3>

              <p className="mt-2 text-slate-500">
                Please check back later for exciting travel offers.
              </p>
            </div>
          ) : visiblePackages.length === 0 ? (
            <div className="rounded-2xl bg-white px-5 py-14 text-center shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                No matching packages
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try another search or clear the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="mt-5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((item) => (
                <div
                  key={item._id}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Package Image */}
                  <div className="relative h-60 overflow-hidden bg-slate-200">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package size={50} className="text-slate-400" />
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow">
                      {item.duration}
                    </div>
                    <div className="absolute right-4 top-4 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      {item.category || "General"}
                    </div>
                  </div>

                  {/* Package Details */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-amber-600">
                      <MapPin size={16} />
                      {item.destination}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <div>
                        <p className="text-xs text-slate-400">
                          Starting from
                        </p>

                        <p className="mt-1 flex items-center text-xl font-bold text-slate-900">
                          <IndianRupee size={18} />
                          {Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <Link
                        to={`/packages/${item._id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-600"
                      >
                        View Details
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Packages;
