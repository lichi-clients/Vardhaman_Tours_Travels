import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { useBusinessSettings } from "../context/BusinessSettingsContext";
import { createWhatsAppUrl } from "../utils/whatsapp";
import WhatsAppLink from "./WhatsAppLink";
import logo from "../assets/logo.jpg";
const serviceCategories = [
  ["Flights", "flights"],
  ["Hotels", "hotels"],
  ["Trains", "trains"],
  ["Buses", "buses"],
  ["Cabs", "cabs"],
  ["Activities", "activities"],
  ["Visa assistance", "visa"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { settings } = useBusinessSettings();
  const location = useLocation();

  const businessName =
    settings?.businessName || "VARDHAMAN TOURS & TRAVELS";
  const phone = String(settings?.phone || "").replace(/[^\d+]/g, "");
  const hasWhatsApp = Boolean(createWhatsAppUrl(settings?.whatsapp, ""));
  const transparent = location.pathname === "/" && !scrolled;
  const hasUtilityDetails =
    phone || settings?.email || settings?.openingHours || hasWhatsApp;

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const serviceLink = (name, category) => ({
    name,
    path: `/services?category=${category}`,
  });

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Holiday packages", path: "/packages" },
    { name: "Destinations", path: "/destinations" },
    { name: "My Activity", path: "/my-activity" },
    { name: "Contact", path: "/contact" },
  ];

  const isServiceCategoryActive = (isActive, category) =>
    isActive &&
    location.pathname === "/services" &&
    new URLSearchParams(location.search).get("category") === category;

  const transparentLink = transparent
    ? "text-white/90 hover:text-amber-300"
    : "text-slate-700 hover:text-amber-800";

  const activeLink = transparent
    ? "text-amber-300"
    : "text-amber-800";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        transparent
          ? "border-white/15 bg-slate-950/25 text-white"
          : "border-slate-200/80 bg-white/95 text-slate-900 shadow-sm backdrop-blur-xl"
      }`}
    >
      {hasUtilityDetails && (
        <div
          className={`hidden border-b sm:block ${
            transparent
              ? "border-white/10 bg-slate-950/20"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 text-[11px] lg:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className={`${transparentLink} transition-colors`}
                >
                  {settings.phone}
                </a>
              )}
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className={`${transparentLink} transition-colors`}
                >
                  {settings.email}
                </a>
              )}
              {settings?.openingHours && (
                <span className={transparent ? "text-white/70" : "text-slate-500"}>
                  Support hours: {settings.openingHours}
                </span>
              )}
            </div>
            {hasWhatsApp && (
              <WhatsAppLink
                number={settings?.whatsapp}
                message={`Hello, I would like to contact ${businessName}.`}
                className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                  transparent
                    ? "text-amber-300 hover:text-amber-200"
                    : "text-emerald-700 hover:text-emerald-800"
                }`}
                iconSize={14}
              >
                WhatsApp support
              </WhatsAppLink>
            )}
          </div>
        </div>
      )}

      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
      <Link
  to="/"
  onClick={closeMenus}
  className="flex min-w-0 items-center gap-3 text-inherit"
  aria-label={`${businessName} home`}
>
  {/* Business Logo */}
  <img
    src={logo}
    alt={businessName}
    className="h-11 w-11 shrink-0 rounded-full border-2 border-amber-500 object-cover p-0.5 sm:h-12 sm:w-12"
  />

  {/* Business Name */}
  <div className="min-w-0">
    <span className="block truncate text-sm font-bold tracking-wide sm:text-base">
      {businessName}
    </span>

    <span
      className={`mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.2em] ${
        transparent ? "text-amber-300" : "text-amber-700"
      }`}
    >
      Tours &amp; Travels
    </span>
  </div>
</Link>

        <div className="hidden items-center gap-4 xl:flex 2xl:gap-5">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap text-sm font-medium transition-colors ${
                isActive ? activeLink : transparentLink
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `whitespace-nowrap text-sm font-medium transition-colors ${
                isActive ? activeLink : transparentLink
              }`
            }
          >
            About
          </NavLink>

          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((open) => !open)}
              className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                location.pathname === "/services" ? activeLink : transparentLink
              }`}
              aria-expanded={servicesOpen}
              aria-controls="desktop-service-menu"
            >
              Travel services
              <ChevronDown
                size={15}
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div
                id="desktop-service-menu"
                className="absolute left-0 top-full z-50 mt-4 grid w-64 gap-1 rounded-2xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl"
              >
                {serviceCategories.map(([name, category]) => (
                  <NavLink
                    key={category}
                    to={serviceLink(name, category).path}
                    onClick={() => setServicesOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-2.5 text-sm transition ${
                        isServiceCategoryActive(isActive, category)
                          ? "bg-amber-50 font-semibold text-amber-900"
                          : "hover:bg-slate-50"
                      }`
                    }
                  >
                    {name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {navLinks
            .filter((link) =>
              ["Holiday packages", "Destinations", "My Activity", "Contact"].includes(
                link.name
              )
            )
            .map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive ? activeLink : transparentLink
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
        </div>

        <div className="hidden shrink-0 xl:block">
          <WhatsAppLink
            number={settings?.whatsapp}
            message={`Hello, I would like to learn more about ${businessName}.`}
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          />
        </div>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className={`rounded-lg p-2 transition hover:bg-black/5 xl:hidden ${
            transparent ? "text-white hover:bg-white/10" : "text-slate-900"
          }`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 xl:hidden ${
          menuOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`mx-4 mb-4 rounded-2xl border p-3 shadow-xl ${
            transparent
              ? "border-white/15 bg-slate-950/95"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="max-h-[70vh] overflow-y-auto">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? transparent
                        ? "bg-white/10 text-amber-300"
                        : "bg-amber-50 text-amber-800"
                      : transparent
                        ? "text-white hover:bg-white/10"
                        : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setServicesOpen((open) => !open)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium ${
                transparent ? "text-white" : "text-slate-700"
              }`}
              aria-expanded={servicesOpen}
              aria-controls="mobile-service-menu"
            >
              Travel services
              <ChevronDown
                size={16}
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div id="mobile-service-menu" className="mb-2 ml-3 border-l border-slate-200 pl-2">
                {serviceCategories.map(([name, category]) => (
                  <NavLink
                    key={category}
                    to={serviceLink(name, category).path}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 text-sm ${
                        isServiceCategoryActive(isActive, category)
                          ? "bg-amber-50 font-semibold text-amber-900"
                          : transparent
                            ? "text-slate-200 hover:bg-white/10"
                            : "text-slate-600 hover:bg-slate-50"
                      }`
                    }
                  >
                    {name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          <WhatsAppLink
            number={settings?.whatsapp}
            message={`Hello, I would like to learn more about ${businessName}.`}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
