
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, MapPin } from "lucide-react";
import API from "../../api/axios";

const initialForm = {
  name: "",
  country: "India",
  description: "",
  image: "",
  isActive: true,
};

function AdminDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const getAuthConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
    },
  });

  const fetchDestinations = async () => {
    try {
      const response = await API.get("/destinations");
      setDestinations(response.data.data || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load destinations"
      );
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(initialForm);
    setMessage("");
    setShowForm(true);
  };

  const handleEdit = (destination) => {
    setEditingId(destination._id);
    setFormData({
      name: destination.name || "",
      country: destination.country || "India",
      description: destination.description || "",
      image: destination.image || "",
      isActive: destination.isActive ?? true,
    });
    setMessage("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (editingId) {
        await API.put(
          `/destinations/${editingId}`,
          formData,
          getAuthConfig()
        );
        setMessage("Destination updated successfully");
      } else {
        await API.post(
          "/destinations",
          formData,
          getAuthConfig()
        );
        setMessage("Destination added successfully");
      }

      setFormData(initialForm);
      setEditingId(null);
      setShowForm(false);
      await fetchDestinations();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/destinations/${id}`, getAuthConfig());
      setMessage("Destination deleted successfully");
      await fetchDestinations();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete destination"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Destinations
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage the destinations displayed on your website.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-slate-950 hover:bg-amber-400"
          >
            <Plus size={19} />
            Add Destination
          </button>
        </div>

        {message && (
          <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
            {message}
          </div>
        )}

        {showForm && (
          <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Destination" : "Add New Destination"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Destination Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Manali"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Country
                  </label>
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="India"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Image URL *
                </label>
                <input
                  required
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />

                {formData.image && (
                  <img
                    src={formData.image}
                    alt="Destination preview"
                    className="mt-3 h-40 w-64 rounded-xl object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Description *
                </label>
                <textarea
                  required
                  rows="4"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write about this destination..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="h-4 w-4 accent-amber-500"
                />
                Show this destination on website
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "Update Destination"
                    : "Save Destination"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <div
              key={destination._id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {destination.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                      <MapPin size={15} />
                      {destination.country}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      destination.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {destination.isActive ? "Active" : "Hidden"}
                  </span>
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                  {destination.description}
                </p>

                <div className="mt-5 flex gap-3 border-t border-slate-100 pt-4">
                  <button
                    onClick={() => handleEdit(destination)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(destination._id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {destinations.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <MapPin className="mx-auto text-slate-400" size={38} />
            <h3 className="mt-4 font-bold text-slate-800">
              No destinations added yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Click Add Destination to create your first destination.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDestinations;
