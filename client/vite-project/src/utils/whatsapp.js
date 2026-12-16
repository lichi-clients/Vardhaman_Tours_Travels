export const normalizeWhatsAppNumber = (number) =>
  String(number || "").replace(/\D/g, "");

export const createWhatsAppUrl = (number, message) => {
  const normalizedNumber = normalizeWhatsAppNumber(number);

  if (normalizedNumber.length < 10 || normalizedNumber.length > 15) {
    return "";
  }

  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`;
};
