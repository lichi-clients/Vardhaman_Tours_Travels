
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Plane,
  ArrowRight,
} from "lucide-react";
import { useBusinessSettings } from "../context/BusinessSettingsContext";

function Footer() {
  const { settings } = useBusinessSettings();

  const businessName =
    settings?.businessName || "Vardhaman Tours & Travels";

  const phone = settings?.phone
    ? settings.phone.replace(/\D/g, "")
    : "";

  const email = settings?.email || "";
  const address = settings?.address || "";
  const description =
    settings?.description ||
    "Discover beautiful destinations and create unforgettable travel experiences with us.";

  return (
    <footer className="bg-[#101c2c] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500">
                <Plane size={24} className="text-white" />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  {businessName}
                </h2>
                <p className="text-xs tracking-[3px] text-amber-400">
                  TOURS & TRAVELS
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-7 text-gray-400">
              {description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Our Services", "/services"],
                ["Holiday Packages", "/packages"],
                ["Contact Us", "/contact"],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="transition hover:text-amber-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {[
                "Flight Booking",
                "Train Booking",
                "Bus Booking",
                "Holiday Packages",
                "Travel Assistance",
              ].map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <ArrowRight size={14} className="text-amber-400" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">
              Contact Information
            </h3>

            <div className="space-y-5 text-sm text-gray-400">

              {address && (
                <p className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-1 shrink-0 text-amber-400"
                  />
                  <span>{address}</span>
                </p>
              )}

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 transition hover:text-amber-400"
                >
                  <Phone
                    size={18}
                    className="shrink-0 text-amber-400"
                  />
                  {settings.phone}
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 transition hover:text-amber-400"
                >
                  <Mail
                    size={18}
                    className="shrink-0 text-amber-400"
                  />
                  {email}
                </a>
              )}

              {!address && !phone && !email && (
                <p>Contact details will be updated soon.</p>
              )}

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-white/10 pt-7 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {businessName}.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
