
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  LogOut,
  Plane,
  Menu,
  X,
  Settings ,
  MapPin,
    BriefcaseBusiness,
      CalendarCheck,
} from "lucide-react";
import { useBusinessSettings } from "../../context/BusinessSettingsContext";

function AdminSidebar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
      const { settings } = useBusinessSettings();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Packages",
      path: "/admin/packages",
      icon: Package,
    },
    {
      name: "Inquiries",
      path: "/admin/inquiries",
      icon: MessageSquare,
    },
      {
      name: "Services",
      path: "/admin/services",
      icon: BriefcaseBusiness,
    },
    {
      name: "Destinations",
      path: "/admin/destinations",
      icon: MapPin,
    },
    {
  name: "Bookings",
  path: "/admin/bookings",
  icon: CalendarCheck,
},
     {
      name: "Settings",
      path: "/admin/settings",
      icon: Settings ,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed left-0 top-0 z-40 flex w-full items-center justify-between bg-[#101c2c] px-5 py-4 text-white md:hidden">
        <div className="flex items-center gap-3">
          <Plane className="text-amber-400" size={24} />
          <span className="max-w-52 truncate font-bold">
            {settings?.businessName || "Vardhaman"} Admin
          </span>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 hover:bg-white/10"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col bg-slate-950 text-white transition-transform duration-300 md:sticky md:top-0 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-500 p-2">
              <Plane size={23} />
            </div>

            <div>
              <h2 className="max-w-36 truncate font-bold">
                {settings?.businessName || "Vardhaman"}
              </h2>
              <p className="text-xs tracking-wider text-amber-400">
                ADMIN PANEL
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-gray-300 hover:bg-white/10 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-amber-500 text-white"
                      : "text-gray-300 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-red-500/20 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
