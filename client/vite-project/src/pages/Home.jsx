
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Globe2,
  Headphones,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import DestinationsSection from "../components/DestinationsSection";
import HolidayPackages from "../components/HolidayPackages";
function Home() {
  return (
    <MainLayout>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[780px] items-center overflow-hidden bg-slate-950 md:min-h-screen">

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

      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <HolidayPackages />
    </MainLayout>
  );
}

export default Home;
