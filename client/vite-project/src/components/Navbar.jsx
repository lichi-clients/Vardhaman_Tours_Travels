
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { useBusinessSettings } from "../context/BusinessSettingsContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useBusinessSettings();

  const businessName =
    settings?.businessName || "VARDHAMAN TOURS & TRAVELS";

  const phone = settings?.phone
    ? settings.phone.replace(/\D/g, "")
    : "";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Packages", path: "/packages" },
    { name: "My Booking", path: "/check-booking" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="border-b border-white/15 bg-slate-950/30">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-10">

          {/* Business Logo / Name */}
          <Link to="/" className="text-white">
            <span className="text-2xl font-bold tracking-wider">
              {businessName.split(" ")[0].toUpperCase()}
            </span>

            <span className="mt-1 block text-[10px] tracking-[5px] text-amber-400">
              {businessName.split(" ").slice(1).join(" ").toUpperCase()}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-amber-400"
                      : "text-white hover:text-amber-400"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Contact Button */}
          {phone && (
            <a
              href={`tel:${phone}`}
              className="hidden items-center gap-3 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400 lg:flex"
            >
              <Phone size={17} />
              Contact Us
              <ArrowUpRight size={16} />
            </a>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-slate-950 p-5 shadow-2xl lg:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block border-b border-white/10 py-4 text-sm font-medium transition ${
                  isActive
                    ? "text-amber-400"
                    : "text-white hover:text-amber-400"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {phone && (
            <a
              href={`tel:${phone}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-amber-500 py-3 font-semibold text-slate-950"
            >
              <Phone size={17} />
              Contact Us
            </a>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
