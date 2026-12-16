
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Eye,
  EyeOff,
  BriefcaseBusiness,
} from "lucide-react";

import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";

const initialForm = {
  title: "",
  description: "",
  category: "other",
  priceLabel: "",
  bookingMode: "Enquiry",
  displayOrder: "0",
  icon: "Plane",
  image: "",
};

const serviceCategories = [
  ["flights", "Flights"],
  ["hotels", "Hotels"],
  ["trains", "Trains"],
  ["buses", "Buses"],
  ["cabs", "Cabs"],
  ["activities", "Activities"],
  ["visa", "Visa assistance"],
  ["other", "Other"],
];

const bookingModes = ["Enquiry", "Booking Request"];

const availableIcons = [
  "Plane",
  "Hotel",
  "Map",
  "Car",
  "Compass",
  "Headphones",
];

function AdminServices() {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  // Admin Token
  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
    },
  });

  // Fetch All Services
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/services/admin/all",
        getConfig()
      );

      setServices(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load services."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add Form
  const openAddForm = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setShowForm(true);
  };

  // Edit Service
  const handleEdit = (service) => {
    setEditingId(service._id);

    setFormData({
      title: service.title || "",
      description: service.description || "",
      category: service.category || "other",
      priceLabel: service.priceLabel || "",
      bookingMode: service.bookingMode || "Enquiry",
      displayOrder: String(service.displayOrder ?? 0),
      icon: service.icon || "Plane",
      image: service.image || "",
    });

    setError("");
    setShowForm(true);
  };

  // Create / Update Service
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      const payload = {
        ...formData,
        displayOrder: Number(formData.displayOrder),
      };

      if (editingId) {
        await API.put(
          `/services/${editingId}`,
          payload,
          getConfig()
        );
      } else {
        await API.post(
          "/services",
          payload,
          getConfig()
        );
      }

      setShowForm(false);
      setFormData(initialForm);
      setEditingId(null);

      await fetchServices();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save service."
      );
    } finally {
      setSaving(false);
    }
  };

  // Show / Hide Service
  const handleToggleStatus = async (service) => {
    const isActive = service.isActive !== false;

    const confirmed = window.confirm(
      isActive
        ? "Do you want to hide this service from the website?"
        : "Do you want to show this service on the website?"
    );

    if (!confirmed) return;

    try {
      setUpdatingId(service._id);
      setError("");

      await API.put(
        `/services/${service._id}`,
        { isActive: !isActive },
        getConfig()
      );

      await fetchServices();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to update service status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete Service
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service permanently?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await API.delete(
        `/services/${id}`,
        getConfig()
      );

      await fetchServices();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to delete service."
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
              Services Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Add and manage your travel services.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-600"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>

        {/* Error */}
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
                {editingId ? "Edit Service" : "Add New Service"}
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

                {/* Service Title */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Service Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Flight Booking"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* Icon */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Select Icon
                  </label>

                  <select
                    name="icon"
                    value={formData.icon}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  >
                    {availableIcons.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="service-category"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Service Category
                  </label>
                  <select
                    id="service-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                  >
                    {serviceCategories.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="service-price-label"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Price / Pricing Label
                  </label>
                  <input
                    id="service-price-label"
                    type="text"
                    name="priceLabel"
                    value={formData.priceLabel}
                    onChange={handleChange}
                    maxLength={120}
                    placeholder="e.g. Request a quote"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service-booking-mode"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Request Mode
                  </label>
                  <select
                    id="service-booking-mode"
                    name="bookingMode"
                    value={formData.bookingMode}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                  >
                    {bookingModes.map((mode) => (
                      <option key={mode}>{mode}</option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-slate-500">
                    Requests are confirmed with the team; no live inventory is displayed.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="service-display-order"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Display Order
                  </label>
                  <input
                    id="service-display-order"
                    type="number"
                    name="displayOrder"
                    value={formData.displayOrder}
                    onChange={handleChange}
                    min="0"
                    max="999"
                    step="1"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* Image URL */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Image URL (Optional)
                  </label>

                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Paste image URL"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe this travel service..."
                    rows={4}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Service"
                    : "Save Service"}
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

        {/* Services Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <BriefcaseBusiness
                size={20}
                className="text-amber-500"
              />
              All Services ({services.length})
            </div>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-500">
              Loading services...
            </p>
          ) : services.length === 0 ? (
            <p className="p-8 text-center text-slate-500">
              No services found. Click Add Service to create one.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">

                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Category &amp; Pricing</th>
                    <th className="px-5 py-4">Icon</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {services.map((service) => {
                    const isActive = service.isActive !== false;

                    return (
                      <tr key={service._id}>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-800">
                            {service.title}
                          </p>

                          <p className="mt-1 max-w-xs truncate text-sm text-slate-500">
                            {service.description}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          <p className="font-medium capitalize">
                            {service.category || "other"}
                          </p>
                          <p className="mt-1">
                            {service.priceLabel || "No pricing label"}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {service.bookingMode || "Enquiry"} · Order{" "}
                            {service.displayOrder ?? 0}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {service.icon || "Plane"}
                        </td>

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

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">

                            <button
                              onClick={() =>
                                handleToggleStatus(service)
                              }
                              disabled={updatingId === service._id}
                              title={
                                isActive
                                  ? "Hide Service"
                                  : "Show Service"
                              }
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

                            <button
                              onClick={() => handleEdit(service)}
                              title="Edit"
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(service._id)
                              }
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

export default AdminServices;
