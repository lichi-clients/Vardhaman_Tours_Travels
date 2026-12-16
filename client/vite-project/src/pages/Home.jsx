
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Globe2,
  Headphones,
  Quote,
} from "lucide-react";

import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import DestinationsSection from "../components/DestinationsSection";
import HolidayPackages from "../components/HolidayPackages";
import TravelSearch from "../components/TravelSearch";
function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[700px] items-center overflow-hidden bg-slate-950 md:min-h-[760px]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40 lg:px-10">

          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-[2px] text-amber-300 backdrop-blur-md">
              <Globe2 size={17} />
              Discover. Explore. Experience.
            </div>

            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Explore The World,
              <span className="mt-2 block text-amber-400">
                Your Way.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 md:text-lg">
              Every journey tells a story. Let us help you plan
              memorable trips, explore beautiful destinations,
              and enjoy a smoother travel experience.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/packages"
                className="group inline-flex items-center gap-3 rounded-full bg-amber-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-400"
              >
                Explore Packages
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-4 font-semibold text-white transition hover:border-white hover:bg-white hover:text-slate-950"
              >
                Plan Your Journey
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* TRUST FEATURES */}
          <div className="mt-20 grid max-w-4xl grid-cols-1 gap-7 border-t border-white/20 pt-8 sm:grid-cols-3">

            <div className="flex items-center gap-4">
              <ShieldCheck className="shrink-0 text-amber-400" size={30} />
              <div>
                <h3 className="font-semibold text-white">Reliable Service</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Travel with confidence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Globe2 className="shrink-0 text-amber-400" size={30} />
              <div>
                <h3 className="font-semibold text-white">Beautiful Places</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Discover new destinations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Headphones className="shrink-0 text-amber-400" size={30} />
              <div>
                <h3 className="font-semibold text-white">Travel Assistance</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Support for your plans
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <TravelSearch />
      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <HolidayPackages />

      <section className="bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Why Travel With Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Thoughtful planning, from start to finish
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Travel plans shaped around you", "Share your needs and explore options that suit your journey.", ShieldCheck],
              ["Destinations worth discovering", "Browse destinations and packages managed by our travel team.", Globe2],
              ["Support when you need it", "Get in touch with the team for help with your travel enquiry.", Headphones],
            ].map(([title, description, Icon]) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
              >
                <Icon size={24} className="text-amber-700" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <Quote size={28} className="mx-auto text-amber-600" aria-hidden="true" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Customer feedback
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
            Real travel stories belong here
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
            This website preview does not include customer reviews. Verified feedback can be added here when it is available.
          </p>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-16 text-center text-white lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Start planning
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Let’s plan a journey that feels like yours.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
            Explore available packages or share your travel plans with our team.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Explore packages <ArrowRight size={17} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Contact us <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
