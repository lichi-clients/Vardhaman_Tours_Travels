
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Package,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";

const initialForm = {
  title: "",
  destination: "",
  description: "",
  price: "",
  duration: "",
  category: "General",
  inclusions: "",
  exclusions: "",
  itinerary: "",
  image: "",
};

const packageCategories = [
  "General",
  "Adventure",
  "Beach",
  "Cultural",
  "Family",
  "Pilgrimage",
  "Wildlife",
];

const parseList = (value) =>
  value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Admin Token Configuration
  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
    },
  });

  // Fetch All Packages (Active + Hidden)
  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/packages/admin/all",
        getConfig()
      );

      setPackages(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load packages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  // Handle Form Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add Package Form
  const openAddForm = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setShowForm(true);
  };

  // Edit Package
  const handleEdit = (item) => {
    setEditingId(item._id);

    setFormData({
      title: item.title || "",
      destination: item.destination || "",
      description: item.description || "",
      price: item.price ?? "",
      duration: item.duration || "",
      category: item.category || "General",
      inclusions: Array.isArray(item.inclusions)
        ? item.inclusions.join("\n")
        : "",
      exclusions: Array.isArray(item.exclusions)
        ? item.exclusions.join("\n")
        : "",
      itinerary: Array.isArray(item.itinerary)
        ? item.itinerary.join("\n")
        : "",
      image: item.image || "",
    });

    setError("");
    setShowForm(true);
  };

  // Add / Update Package
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        inclusions: parseList(formData.inclusions),
        exclusions: parseList(formData.exclusions),
        itinerary: parseList(formData.itinerary),
      };

      if (editingId) {
        await API.put(
          `/packages/${editingId}`,
          payload,
          getConfig()
        );
      } else {
        await API.post(
          "/packages",
          payload,
          getConfig()
        );
      }

      setShowForm(false);
      setFormData(initialForm);
      setEditingId(null);

      await fetchPackages();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save package."
      );
    } finally {
      setSaving(false);
    }
  };

  // Show / Hide Package
  const handleToggleStatus = async (item) => {
    const isCurrentlyActive = item.isActive !== false;

    const confirmed = window.confirm(
      isCurrentlyActive
        ? "Are you sure you want to hide this package from the website?"
        : "Do you want to show this package on the website?"
    );

    if (!confirmed) return;

    try {
      setUpdatingId(item._id);
      setError("");

      await API.put(
        `/packages/${item._id}`,
        {
          isActive: !isCurrentlyActive,
        },
        getConfig()
      );

      await fetchPackages();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to update package status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete Package
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this package permanently?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await API.delete(
        `/packages/${id}`,
        getConfig()
      );

      await fetchPackages();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to delete package."
      );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 pb-8 pt-24 sm:px-8 md:pt-8">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              Management
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Holiday Packages
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Add and manage your travel packages.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-600"
          >
            <Plus size={18} />
            Add Package
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? "Edit Package" : "Add New Package"}
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">

                {[
                  ["title", "Package Title", "Enter package title"],
                  ["destination", "Destination", "Enter destination"],
                  ["price", "Price (₹)", "Enter price"],
                  ["duration", "Duration", "e.g. 5 Days / 4 Nights"],
                  ["image", "Image URL", "Paste image URL"],
                ].map(([name, label, placeholder]) => (
                  <div key={name}>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      {label}
                    </label>

                    <input
                      type={name === "price" ? "number" : "text"}
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      min={name === "price" ? "0" : undefined}
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="package-category"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Package Category
                  </label>
                  <select
                    id="package-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                  >
                    {packageCategories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the holiday package..."
                    rows={4}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {[
                  ["inclusions", "What's Included", "Add one item per line."],
                  ["exclusions", "What's Not Included", "Add one item per line."],
                  ["itinerary", "Day-by-day Itinerary", "Add one day or activity per line."],
                ].map(([name, label, placeholder]) => (
                  <div key={name}>
                    <label
                      htmlFor={`package-${name}`}
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      {label}
                    </label>
                    <textarea
                      id={`package-${name}`}
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      rows={4}
                      maxLength={name === "itinerary" ? 15000 : 6000}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      Enter up to 30 lines.
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Package"
                    : "Save Package"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Packages Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <Package size={20} className="text-amber-500" />
              All Packages ({packages.length})
            </div>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-500">
              Loading packages...
            </p>
          ) : packages.length === 0 ? (
            <p className="p-8 text-center text-slate-500">
              No packages found. Click Add Package to create one.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">

                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Package</th>
                    <th className="px-5 py-4">Destination</th>
                    <th className="px-5 py-4">Duration</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {packages.map((item) => {
                    const isActive = item.isActive !== false;

                    return (
                      <tr key={item._id}>

                        <td className="px-5 py-4 font-semibold text-slate-800">
                          {item.title}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {item.destination}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {item.duration}
                        </td>

                        <td className="px-5 py-4 font-semibold text-slate-800">
                          ₹{Number(item.price).toLocaleString("en-IN")}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {isActive ? "Active" : "Hidden"}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">

                            {/* Show / Hide */}
                            <button
                              onClick={() => handleToggleStatus(item)}
                              disabled={updatingId === item._id}
                              title={isActive ? "Hide Package" : "Show Package"}
                              className={`rounded-lg p-2 disabled:opacity-50 ${
                                isActive
                                  ? "bg-amber-50 text-amber-600 hover:bg-amber-100"
                                  : "bg-green-50 text-green-600 hover:bg-green-100"
                              }`}
                            >
                              {isActive ? (
                                <EyeOff size={17} />
                              ) : (
                                <Eye size={17} />
                              )}
                            </button>

                            {/* Edit */}
                            <button
                              onClick={() => handleEdit(item)}
                              title="Edit"
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            >
                              <Pencil size={17} />
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(item._id)}
                              title="Delete"
                              className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminPackages;
