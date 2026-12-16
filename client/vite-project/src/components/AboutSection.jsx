
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusinessSettings } from "../context/BusinessSettingsContext";

function AboutSection() {
  const { settings } = useBusinessSettings();
  const businessName = settings?.businessName || "Vardhaman Tours & Travels";

  return (
    <section className="overflow-hidden bg-white px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        <div className="relative mx-auto w-full max-w-xl">
          <img
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1100&q=85"
            alt="Beautiful travel destination"
            className="h-[420px] w-full rounded-[28px] object-cover sm:h-[520px]"
          />

          <div className="absolute -bottom-7 right-3 rounded-2xl bg-amber-500 p-6 shadow-xl sm:right-[-20px]">
            <p className="text-sm font-semibold text-slate-900">
              Make Every
            </p>
            <p className="text-2xl font-bold text-slate-950">
              Journey Special
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
            About {businessName}
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Travel More.
            <span className="block text-amber-500">
              Worry Less.
            </span>
          </h2>

          <p className="mt-7 leading-8 text-slate-600">
            {settings?.description ||
              `Welcome to ${businessName}. We aim to make your travel planning simple and convenient. From transportation options to holiday planning, we help you explore possibilities for your next journey.`}
          </p>

          <div className="mt-8 space-y-5">
            {[
              "Convenient travel planning",
              "Multiple travel service options",
              "Assistance with your travel enquiries",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <Check size={16} />
                </span>
                <span className="font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            Discover More
            <ArrowUpRight size={19} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
