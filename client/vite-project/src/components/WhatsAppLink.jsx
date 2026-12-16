import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "../utils/whatsapp";

function WhatsAppLink({
  number,
  message = "Hello, I would like to know more about your travel services.",
  children = "Chat on WhatsApp",
  className = "",
  iconSize = 18,
  ...linkProps
}) {
  const href = createWhatsAppUrl(number, message);

  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...linkProps}
    >
      <MessageCircle size={iconSize} aria-hidden="true" />
      {children}
    </a>
  );
}

export default WhatsAppLink;
