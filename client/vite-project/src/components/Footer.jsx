import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Plane,
} from "lucide-react";
import { useBusinessSettings } from "../context/BusinessSettingsContext";
import { createWhatsAppUrl } from "../utils/whatsapp";
import WhatsAppLink from "./WhatsAppLink";

const currentYear = new Date().getFullYear();

const travelServices = [
  ["Flight Booking", "/services?category=flights"],
  ["Hotel Booking", "/services?category=hotels"],
  ["Train Booking", "/services?category=trains"],
  ["Bus Booking", "/services?category=buses"],
  ["Holiday Packages", "/packages"],
  ["Cab Booking", "/services?category=cabs"],
  ["Visa Assistance", "/services?category=visa"],
];

function Footer() {
  const { settings } = useBusinessSettings();
  const businessName =
    settings?.businessName || "Vardhaman Tours & Travels";
  const phone = String(settings?.phone || "").replace(/[^\d+]/g, "");
  const email = settings?.email || "";
  const address = settings?.address || "";
  const socialLinks = settings?.socialLinks || {};
  const hasWhatsApp = Boolean(createWhatsAppUrl(settings?.whatsapp, ""));

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <section>
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
                <Plane size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-bold">
                  {businessName}
                </span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[0.2em] text-amber-300">
                  Tours &amp; Travels
                </span>
              </span>
            </Link>
            {settings?.description && (
              <p className="mt-5 text-sm leading-7 text-slate-400">
                {settings.description}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {["facebook", "instagram", "youtube"].map((network) =>
                socialLinks[network] ? (
                  <a
                    key={network}
                    href={socialLinks[network]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${network}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-xs capitalize text-slate-300 transition hover:border-amber-400 hover:text-amber-300"
                  >
                    {network}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : null
              )}
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Packages", "/packages"],
                ["Destinations", "/destinations"],
                ["Services", "/services"],
                ["Contact", "/contact"],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="transition hover:text-amber-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider">
              Travel Services
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              {travelServices.map(([label, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="transition hover:text-amber-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider">
              Customer Support
            </h2>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link
                  to="/my-activity"
                  className="transition hover:text-amber-300"
                >
                  My Activity
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-amber-300"
                >
                  Contact Support
                </Link>
              </li>
              {phone && (
                <li>
                  <a
                    href={`tel:${phone}`}
                    className="flex items-start gap-2 transition hover:text-amber-300"
                  >
                    <Phone size={16} className="mt-0.5 shrink-0 text-amber-400" />
                    {settings.phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-start gap-2 break-all transition hover:text-amber-300"
                  >
                    <Mail size={16} className="mt-0.5 shrink-0 text-amber-400" />
                    {email}
                  </a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" />
                  <span>{address}</span>
                </li>
              )}
              {settings?.openingHours && (
                <li className="text-slate-400">
                  Support hours: {settings.openingHours}
                </li>
              )}
              {hasWhatsApp && (
                <li>
                  <WhatsAppLink
                    number={settings?.whatsapp}
                    message={`Hello, I would like to contact ${businessName}.`}
                    className="inline-flex items-center gap-2 text-emerald-300 transition hover:text-emerald-200"
                  />
                </li>
              )}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            Copyright {currentYear} {businessName}. All rights reserved.
          </p>
          <div className="flex justify-center gap-5">
            <Link
              to="/privacy-policy"
              className="transition hover:text-amber-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="transition hover:text-amber-300"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
