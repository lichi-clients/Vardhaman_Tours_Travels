
import {
  Plane,
  MapPin,
  Users,
  Award,
  ShieldCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useBusinessSettings } from "../context/BusinessSettingsContext";

function About() {
  const { settings } = useBusinessSettings();
  const businessName = settings?.businessName || "Vardhaman Tours & Travels";

  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted Travel Support",
      description:
        "We aim to make every journey comfortable, convenient and reliable.",
    },
    {
      icon: MapPin,
      title: "Beautiful Destinations",
      description:
        "Explore exciting destinations and discover memorable travel experiences.",
    },
    {
      icon: Users,
      title: "Customer Focused",
      description:
        "We focus on understanding your travel needs and helping you plan better.",
    },
    {
      icon: Headphones,
      title: "Travel Assistance",
      description:
        "Our team is here to assist you with your travel-related enquiries.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#101c2c] px-6 py-24 text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
            alt="Beautiful mountain destination"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-3xl">
          <p className="font-bold uppercase tracking-[4px] text-amber-400">
            Get to Know Us
          </p>

          <h1 className="mt-5 text-4xl font-bold md:text-6xl">
            About {businessName}
          </h1>

          <p className="mt-6 leading-8 text-slate-300">
            Your journey matters to us. We are here to help you explore
            destinations and plan travel experiences worth remembering.
          </p>
        </div>
      </section>

      {/* About Company */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000"
              alt="Travel planning"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              Making Every Journey Special
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              {businessName} is focused on helping people
              discover destinations and plan their journeys with ease.
              From travel enquiries to holiday planning, we aim to make
              your travel experience simple and enjoyable.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you are planning a family holiday, a personal trip
              or a group journey, we are here to help you explore suitable
              travel options.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-amber-500 px-6 py-3 font-bold text-white transition hover:bg-amber-600"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#F5F6F8] px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-[#101c2c] p-9 text-white md:p-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-slate-950">
              <Plane size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>

            <p className="mt-4 leading-8 text-slate-300">
              To make travel planning easier and more accessible by
              helping customers find suitable travel options and
              memorable holiday experiences.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-9 shadow-sm md:p-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Award size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-900">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              To build lasting customer relationships through convenient
              travel services, helpful support and enjoyable journeys.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Travel Planning Made Easier
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              We want to make your travel planning experience smooth,
              convenient and enjoyable.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-100 p-7 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Travel planning process */}
      <section className="bg-slate-50 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-amber-700">
              A Clear Process
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              How travel planning works
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              From your first enquiry to confirmed travel arrangements, each
              step is discussed with you.
            </p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Share your plans",
                "Tell us where you want to go, when you plan to travel and what you need.",
              ],
              [
                "Review suitable options",
                "Our team reviews your request and gets in touch to discuss possible arrangements.",
              ],
              [
                "Confirm the details",
                "Availability, pricing and arrangements are confirmed with you before a booking is finalized.",
              ],
              [
                "Get ready to travel",
                "After confirmation, our team shares the relevant next steps for your journey.",
              ],
            ].map(([title, description], index) => (
              <li
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-900">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-500 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
          Ready to Plan Your Next Journey?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-slate-800">
          Get in touch with us and start planning your next travel experience.
        </p>

        <Link
          to="/packages"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#101c2c] px-7 py-3 font-bold text-white transition hover:bg-slate-800"
        >
          Explore Packages
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default About;
