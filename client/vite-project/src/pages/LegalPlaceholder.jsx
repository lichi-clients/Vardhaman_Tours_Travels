import { Link, useLocation } from "react-router-dom";
import { useBusinessSettings } from "../context/BusinessSettingsContext";

function LegalPlaceholder() {
  const { pathname } = useLocation();
  const { settings } = useBusinessSettings();
  const isPrivacyPolicy = pathname === "/privacy-policy";
  const title = isPrivacyPolicy ? "Privacy Policy" : "Terms & Conditions";
  const businessName =
    settings?.businessName || "Vardhaman Tours & Travels";

  return (
    <section className="min-h-[65vh] bg-slate-50 px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
          {businessName}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-slate-700">
          <p className="font-semibold text-slate-900">
            Draft placeholder — content requires review.
          </p>
          <p className="mt-2">
            This page is not a published {isPrivacyPolicy ? "privacy policy" : "terms agreement"}.
            {` ${businessName}`} must add its approved legal content here before
            relying on or publishing this page.
          </p>
        </div>
        <p className="mt-7 text-sm leading-7 text-slate-600">
          For questions, please contact the business using the details on the{" "}
          <Link
            to="/contact"
            className="font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-900"
          >
            Contact page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

export default LegalPlaceholder;
