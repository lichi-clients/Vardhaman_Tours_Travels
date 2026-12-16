import { useBusinessSettings } from "../context/BusinessSettingsContext";
import WhatsAppLink from "./WhatsAppLink";

function FloatingWhatsApp() {
  const { settings } = useBusinessSettings();

  return (
    <WhatsAppLink
      number={settings?.whatsapp}
      message={`Hello, I would like to learn more about ${
        settings?.businessName || "your travel services"
      }.`}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF62] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#168f4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-7 sm:right-7"
      iconSize={25}
    >
      <span className="sr-only">Chat with us on WhatsApp</span>
    </WhatsAppLink>
  );
}

export default FloatingWhatsApp;
