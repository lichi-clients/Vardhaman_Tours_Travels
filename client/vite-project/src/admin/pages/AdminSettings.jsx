
import { useEffect, useState } from "react";
import { Save, Loader2, Settings } from "lucide-react";
import API from "../../api/axios";
import AdminSidebar from "../components/AdminSidebar";
import { useBusinessSettings } from "../../context/BusinessSettingsContext";

const initialForm = {
  businessName: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  mapEmbedUrl: "",
  mapDirectionsUrl: "",
  openingHours: "",
  description: "",
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
};

function AdminSettings() {
  const { refreshSettings } = useBusinessSettings();
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch existing settings
  const fetchSettings = async () => {
    try {
      const response = await API.get("/settings");

      if (response.data.success && response.data.data) {
        setFormData({
          ...initialForm,
          ...response.data.data,
          socialLinks: {
            ...initialForm.socialLinks,
            ...(response.data.data.socialLinks || {}),
          },
        });
      }
    } catch (error) {
      console.error("Settings Fetch Error:", error);
      setMessage("Unable to load settings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle social links
  const handleSocialChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  // Save settings
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const response = await API.put("/settings", formData);
      await refreshSettings();

      setMessage(
        response.data.message || "Settings saved successfully!"
      );
    } catch (error) {
      console.error("Settings Update Error:", error);
      setMessage(
        error.response?.data?.message || "Unable to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex flex-1 items-center justify-center">
          <Loader2 className="animate-spin text-blue-600" size={32} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 pb-10 pt-24 sm:px-8 md:pt-8">
        <div className="mx-auto max-w-5xl">

          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <Settings size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Website Settings
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your business information and contact details.
                </p>
              </div>
            </div>
          </div>

          {message && (
            <div className="mb-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Business Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Business Information
              </h2>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Business Name</label>
                  <input
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter business name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Business Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className={inputClass}
                    placeholder="Enter business description"
                  />
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Contact Information
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className={labelClass}>WhatsApp Number</label>
                  <input
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Include country calling code"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Include the international country calling code for WhatsApp links.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label className={labelClass}>Opening Hours</label>
                  <input
                    name="openingHours"
                    value={formData.openingHours}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. Monday - Saturday, 9 AM - 6 PM"
                  />
                </div>
              </div>
            </section>

            {/* Location Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Business Location & Google Maps
              </h2>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Full Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className={inputClass}
                    placeholder="Enter complete business address"
                  />
                </div>

                <div>
                  <label className={labelClass}>Google Maps Embed URL</label>
                  <input
                    name="mapEmbedUrl"
                    value={formData.mapEmbedUrl}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Paste Google Maps embed URL"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Use the embed URL from Google Maps, not the iframe HTML code.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Google Maps Directions URL</label>
                  <input
                    name="mapDirectionsUrl"
                    value={formData.mapDirectionsUrl}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Paste Google Maps directions link"
                  />
                </div>
              </div>
            </section>

            {/* Social Links */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Social Media Links
              </h2>

              <div className="space-y-5">
                <div>
                  <label className={labelClass}>Facebook URL</label>
                  <input
                    name="facebook"
                    value={formData.socialLinks.facebook}
                    onChange={handleSocialChange}
                    className={inputClass}
                    placeholder="https://facebook.com/..."
                  />
                </div>

                <div>
                  <label className={labelClass}>Instagram URL</label>
                  <input
                    name="instagram"
                    value={formData.socialLinks.instagram}
                    onChange={handleSocialChange}
                    className={inputClass}
                    placeholder="https://instagram.com/..."
                  />
                </div>

                <div>
                  <label className={labelClass}>YouTube URL</label>
                  <input
                    name="youtube"
                    value={formData.socialLinks.youtube}
                    onChange={handleSocialChange}
                    className={inputClass}
                    placeholder="https://youtube.com/..."
                  />
                </div>
              </div>
            </section>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}

                {saving ? "Saving..." : "Save Settings"}
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default AdminSettings;
